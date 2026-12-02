// Intercom configuration
const APP_ID = 'f20taohh';
const API_HOST = '/_ext/dgs.ig.com';
const ERROR_FALLBACK_URL = API_HOST + '/ig-assist/app/error-fallback.html';
let clientDataReceived = false;
let currentUserCST = null;
let currentDeviceUserAgent = null;
let intercomCurrentLocale = null;
let intercomCurrentIgCompany = null;
let intercomFailed = false;       // true when Intercom script fails to load
let fallbackIframeRef = null;     // reference to active fallback popup (non-iframe mode)
let onHideRegistered = false;     // guard against multiple onHide registrations on user switch

// Fallback popup styles (non-iframe only)
const FALLBACK_POPUP_STYLE =
    'position:fixed;bottom:20px;right:20px;width:376px;height:704px;border:none;' +
    'z-index:2147483647;border-radius:16px;overflow:hidden;' +
    'box-shadow:0 5px 40px rgba(0,0,0,0.16);background:#fff;';

// Detect if running in iframe vs direct script
const isInIframe = window.self !== window.top;

// Capture native postMessage via a temporary iframe before Angular Zone.js can override it.
// Zone.js patches window.addEventListener/postMessage but not dynamically created iframe windows.
// Using this reference fires real trusted message events that Zone.js delivers to its handlers.
const _nativePostMessage = (function() {
    try {
        var f = document.createElement('iframe');
        f.style.display = 'none';
        (document.body || document.documentElement).appendChild(f);
        var fn = f.contentWindow.postMessage;
        f.parentNode.removeChild(f);
        return fn;
    } catch (e) {
        return null;
    }
})();

// Safe postMessage helper — uses native postMessage captured above to bypass
// window.postMessage override and Angular Zone.js event interception.
function _safePostMessage(target, message) {
    try {
        if (_nativePostMessage) {
            _nativePostMessage.call(target, message, '*');
        } else {
            // Fallback: dispatchEvent if iframe trick failed
            target.dispatchEvent(new MessageEvent('message', {
                data: message,
                origin: window.location.origin,
                bubbles: false
            }));
        }
    } catch (e) {
        console.error('_safePostMessage failed:', e);
    }
}

// iOS handler name map — shared by sendMessageToPlatforms and sendErrorNotification
const IOS_HANDLER_NAMES = {
    pageReady: 'liveChatPageHandler',
    chatReady: 'liveChatReadyHandler',
    chatHide: 'liveChatCloseHandler',
    errorLoadingChat: 'liveChatErrorHandler'
};

// Notify iOS and Android native bridges only (no web postMessage)
function _notifyNativePlatforms(messageType, data) {
    const message = { [messageType]: true, ...data };
    if (window.webkit && window.webkit.messageHandlers) {
        const handlerName = IOS_HANDLER_NAMES[messageType] || `${messageType}Handler`;
        if (window.webkit.messageHandlers[handlerName]) {
            window.webkit.messageHandlers[handlerName].postMessage(JSON.stringify(message));
        }
    }
    if (window.androidBridge) {
        window.androidBridge.postMessage(JSON.stringify(message));
    }
}

// Common function to send messages to all platforms
function sendMessageToPlatforms(messageType, data) {
    const message = { [messageType]: true, ...data };

    // Send to web (parent window)
    if (isInIframe && window.parent && window.parent !== window) {
        _safePostMessage(window.parent, message);
    } else if (!isInIframe) {
        _safePostMessage(window, message);
    }

    _notifyNativePlatforms(messageType, data);
}

// Send pageReady message
function sendPageReady() {
    sendMessageToPlatforms('pageReady', {});
}

// Send chatReady message
function sendChatReady() {
    sendMessageToPlatforms('chatReady', {});
}

// Send onHide message
function sendHideMessage() {
    sendMessageToPlatforms('chatHide', {});
}

// Log error to API Gateway (fire-and-forget)
function logErrorToApi(errorMessage) {
    try {
        const headers = { 'Content-Type': 'application/json' };
        if (currentUserCST) headers['cst'] = currentUserCST;
        if (currentDeviceUserAgent) headers['x-device-user-agent'] = currentDeviceUserAgent;
        fetch(`${API_HOST}/digital/log/error/web`, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({
                message: errorMessage,
                timestamp: new Date().toISOString(),
                source: 'intercom_loader'
            })
        }).catch(error => console.error('Failed to send error to API Gateway:', error));
    } catch (error) {
        console.error('Error sending notification to API Gateway:', error);
    }
}

// Send error notification: log to API, notify native platforms, and notify web
function sendErrorNotification(errorMessage) {
    // Show error in UI (errorContainer exists in intercom_loader.html for iframe mode)
    const errorContainer = document.getElementById('errorContainer');
    if (errorContainer) {
        errorContainer.textContent = errorMessage;
        errorContainer.style.display = 'block';
    }

    logErrorToApi(errorMessage);

    // Notify iOS and Android via shared handler map
    _notifyNativePlatforms('errorLoadingChat', { message: errorMessage });

    // Web: always notify self; in iframe also notify parent
    // (differs from sendMessageToPlatforms which sends to one or the other, not both)
    _safePostMessage(window, { errorLoadingChat: true, message: errorMessage });
    if (isInIframe && window.parent && window.parent !== window) {
        _safePostMessage(window.parent, { errorLoadingChat: true, error: true, message: errorMessage });
    }
}

// Fallback launcher — replicates Intercom's launcher when its script fails to load (non-iframe only)
function createFallbackLauncher() {
    if (document.getElementById('ig-fallback-launcher')) return;
    var btn = document.createElement('button');
    btn.id = 'ig-fallback-launcher';
    btn.setAttribute('aria-label', 'Open chat');
    btn.style.cssText =
        'position:fixed;bottom:20px;right:20px;width:60px;height:60px;border-radius:50%;' +
        'background:#1f2d3d;border:none;cursor:pointer;z-index:2147483646;' +
        'box-shadow:0 1px 6px 0 rgba(0,0,0,0.06),0 2px 32px 0 rgba(0,0,0,0.16);' +
        'display:flex;align-items:center;justify-content:center;transition:transform 167ms cubic-bezier(0.33,0,0,1);';
    btn.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 32" width="28" height="28">' +
        '<path fill="#fff" d="M28 32s-4.714-1.855-8.231-4H4C2 28 0 26 0 24V4C0 2 2 0 4 0h24c2 0 4 2 4 4v27.501z"/>' +
        '<path fill="#1f2d3d" d="M19.419 11.717H8.581a1.4 1.4 0 000 2.8h10.838a1.4 1.4 0 000-2.8zm-5.086 5.6H8.581a1.4 1.4 0 000 2.8h5.752a1.4 1.4 0 000-2.8z"/>' +
        '</svg>';
    btn.addEventListener('click', function() { showFallbackPage(); });
    document.body.appendChild(btn);
}

function showFallbackPage() {
    // In non-iframe mode, prevent duplicate popups
    if (!isInIframe && fallbackIframeRef && fallbackIframeRef.parentNode) {
        return;
    }

    // Hide Intercom's launcher if it loaded in a broken/unauthenticated state
    if (!isInIframe && window.Intercom && typeof window.Intercom === 'function') {
        try { window.Intercom('update', { hide_default_launcher: true }); } catch(e) {}
    }

    sendErrorNotification('Intercom failed to load, showing fallback page.');

    var iframe = document.createElement('iframe');
    if (!isInIframe) {
        fallbackIframeRef = iframe;
    }
    iframe.setAttribute('title', 'Fallback');

    if (isInIframe) {
        // Inside WTP iframe: take over the full iframe (which is already the chat popup)
        iframe.style.cssText =
            'position:fixed;top:0;left:0;width:100%;height:100%;border:none;z-index:9999;background:#fff;';
    } else {
        // Non-iframe: render as a chat-sized popup in the bottom-right corner
        iframe.style.cssText = FALLBACK_POPUP_STYLE;
    }

    iframe.onload = function() {
        if (isInIframe) {
            // In WTP iframe: hide close button — WTP handles closing
            try {
                var closeBtn = iframe.contentDocument &&
                    iframe.contentDocument.getElementById('closeButton');
                if (closeBtn) {
                    closeBtn.classList.add('hidden');
                }
            } catch (e) { /* cross-origin access may fail */ }
        }

        setTimeout(function() {
            var locale = intercomCurrentLocale || 'en-GB';
            var igCompany = intercomCurrentIgCompany || 'iggb';
            iframe.contentWindow.postMessage(
                { locale: locale, igCompany: igCompany, hideCloseButton: isInIframe },
                '*'
            );
        }, 100);
    };

    iframe.onerror = function() {
        sendErrorNotification('Intercom and fallback page both failed to load.');
    };

    if (isInIframe) {
        document.body.innerHTML = '';
    } else {
        // Non-iframe: listen for close button click inside the fallback iframe
        window.addEventListener('message', function onFallbackClose(event) {
            if (event.data && event.data.type === 'error_fallback_closed') {
                if (iframe.parentNode) {
                    iframe.parentNode.removeChild(iframe);
                }
                fallbackIframeRef = null;
                window.removeEventListener('message', onFallbackClose);
                sendHideMessage();
            }
        });
    }

    document.body.appendChild(iframe);
    iframe.src = ERROR_FALLBACK_URL;
}

function showIntercom(startTime) {
    const MAX_WAIT_MS = 20000;
    const now = Date.now();

    if (!startTime) {
        startTime = now;
    }

    if (now - startTime >= MAX_WAIT_MS) {
        showFallbackPage();
        return;
    }

    if (!window.Intercom) {
        setTimeout(() => showIntercom(startTime), 500);
        return;
    }

    try {
        window.Intercom('show');
        sendChatReady();
    } catch (error) {
        showFallbackPage();
    }
}

function processClientData(data) {
    const cst = data.CST || data.cst || data.cstToken;

    const {
        accountId = null,
        clientId = null,
        igPlatform = 'WTP',
        VERSION = '1.0.0',
        locale = null,
        igCompany = null
    } = data;

    // Handle device user agent - use provided one for iOS/Android, generate for web
    let deviceUserAgent = data['deviceUserAgent'];
    if (!deviceUserAgent) {
        deviceUserAgent = `vendor=IG Group | applicationType=ig | platform=${igPlatform} | version=${VERSION}`;
    }

    if (locale) {
        intercomCurrentLocale = locale;
    }

    if (igCompany) {
        intercomCurrentIgCompany = igCompany;
    }

    if (!cst) {
        return;
    }

    // Check if this is a different user
    const isNewUser = currentUserCST !== cst;

    if (isNewUser) {
        // Shutdown previous session
        if (window.Intercom) {
            window.Intercom('shutdown');
        }

        // Reset state for new user
        currentUserCST = cst;
        currentDeviceUserAgent = deviceUserAgent;
        clientDataReceived = false;

        // Small delay to ensure shutdown completes before initializing new session
        setTimeout(() => {
            initializeNewUserSession(cst, accountId, clientId, deviceUserAgent);
        }, 100);
    } else if (!clientDataReceived) {
        // Same user, but not initialized yet
        initializeNewUserSession(cst, accountId, clientId, deviceUserAgent);
    }
}

function initializeNewUserSession(cst, accountId, clientId, deviceUserAgent) {
    if (clientDataReceived) {
        return;
    }

    try {
        clientDataReceived = true;

        // Fetch JWT token before booting Intercom
        fetchJWTToken(cst, clientId, accountId, deviceUserAgent)
            .then(jwt => {
                const token = jwt && jwt.token ? jwt.token : null;
                executeIntercom(token);
            })
            .catch(error => {
                console.error('Error fetching JWT token:', error);
                executeIntercom(null);
            })
    } catch (error) {
        console.error('Error in initializeNewUserSession:', error);
        executeIntercom(null);
    }
}

async function fetchJWTToken(cst, clientId, accountId, deviceUserAgent) {
    const headers = { 'cst': cst };

    if (clientId) headers['clientId'] = clientId;
    if (accountId) headers['accountId'] = accountId;
    if (deviceUserAgent) headers['x-device-user-agent'] = deviceUserAgent;

    const response = await fetch(`${API_HOST}/dgs-api/dgs/client/token`, {
        method: 'GET',
        headers: headers
    });

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
}

window.addEventListener('message', function(event) {
    processClientData(event.data);
});

// Non-iframe: exposed global for host page Help/chat button.
// Defined at module level — stable reference, not re-created on user switch.
window.igOpenChat = function() {
    if (intercomFailed) {
        showFallbackPage();
        return;
    }
    if (!window.Intercom || typeof window.Intercom !== 'function') {
        showFallbackPage();
        return;
    }
    // Start a timer — if Intercom doesn't fire onShow within 5s, it failed silently
    var showTimer = setTimeout(function() {
        showFallbackPage();
    }, 5000);
    window.Intercom('onShow', function() {
        clearTimeout(showTimer);
    });
    window.Intercom('show');
};

// Loads the Intercom script and sets up onerror handling (non-iframe fallback).
function loadIntercomScript() {
    var d = document;
    var s = d.createElement('script');
    s.type = 'text/javascript';
    s.async = true;
    s.src = 'https://widget.intercom.io/widget/' + APP_ID;
    var x = d.getElementsByTagName('script')[0];
    x.parentNode.insertBefore(s, x);

    s.onerror = function() {
        intercomFailed = true;
        if (isInIframe) {
            showFallbackPage();
        } else {
            window.Intercom = function(command) {
                if (command === 'show') { showFallbackPage(); }
            };
            createFallbackLauncher();
        }
    };
}

function executeIntercom(jwt) {
    // Configure Intercom settings
    window.intercomSettings = {
        api_base: "https://api-iam.eu.intercom.io",
        app_id: APP_ID,
        hide_default_launcher: false
    };

    // Add JWT if available - Intercom will extract user ID from JWT automatically
    if (jwt) {
        window.intercomSettings.intercom_user_jwt = jwt;
    }

    // Boot Intercom
    if (typeof window.Intercom === 'function') {
        // Intercom already loaded — just boot with new settings
        window.Intercom('boot', window.intercomSettings);
    } else {
        // First load — set up stub queue then load script
        var i = function() { i.c(arguments); };
        i.q = [];
        i.c = function(args) { i.q.push(args); };
        window.Intercom = i;

        if (document.readyState === 'complete') {
            loadIntercomScript();
        } else if (window.attachEvent) {
            window.attachEvent('onload', loadIntercomScript);
        } else {
            window.addEventListener('load', loadIntercomScript, false);
        }
    }

    if (isInIframe) {
        showIntercom();
    }

    // Register onHide once — guards against re-registration on user switch
    if (!onHideRegistered) {
        onHideRegistered = true;
        window.addEventListener('load', function() {
            setTimeout(function() {
                if (window.Intercom) {
                    window.Intercom('onHide', function() {
                        if (isInIframe) {
                            window.Intercom('shutdown');
                        }
                        sendHideMessage();
                    });
                }
            }, 1000);
        });
    }
}

// Handle page cleanup - shutdown Intercom session
window.addEventListener('beforeunload', function() {
    if (window.Intercom) {
        try {
            window.Intercom('shutdown');
        } catch (error) {
            console.error('Error during page unload cleanup:', error);
        }
    }
});

// Initialize page
if (isInIframe) {
    // Running in iframe - wait for parent to send CST
    sendPageReady();
    setTimeout(sendPageReady, 500);
} else {
    // Running as direct script - auto-initialize if CST available
    const directCST = window.CST_TOKEN || window.cstToken;
    if (directCST) {
        processClientData({ CST: directCST });// No pageReady sent
    } else {
        sendPageReady();// pageReady sent only if no CST
        setTimeout(sendPageReady, 500);
    }
}