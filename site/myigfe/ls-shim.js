/* Internal training demo: stand-in for IG's streaming client (Lightstreamer).
 * It never contacts IG.  It polls this server's /_mirror/prices (third-party quotes) and feeds the same callbacks
 * the platform already uses (Subscription listeners: onItemUpdate / ItemUpdate.getValue / forEachChangedField).
 * Only MARKET_V4:<account>:<epic> and PRICE:<account>:<epic> items get prices, and the ACCOUNT item gets the account figures
 * (Demo account: virtual $20,000, nothing open; Live account: zeros); everything else subscribes quietly and never updates. */
(function (global) {
  'use strict';
  var POLL_MS = 3000, ENDPOINT = '/_mirror/prices';
  var MAP = { bid: 'bid', offer: 'offer', ask: 'offer', change: 'change', change_pct: 'change_pct', change_percent: 'change_pct',
              percentagechange: 'change_pct', market_state: 'market_state', market_status: 'market_state', update_time: 'update_time',
              bidprice1: 'bid', askprice1: 'offer' };      // PRICE:<account>:<epic> items (top of book only)
  function lc(s) { return String(s).toLowerCase(); }
  function tolerant(obj) {   // unknown methods are harmless no-ops, so a method I did not anticipate cannot break the platform
    return new Proxy(obj, { get: function (t, k) { if (k in t || typeof k !== 'string' || k === 'then' || k === 'toJSON') return t[k]; return function () {}; } });
  }
  function demoMode() { try { return /(?:^|;\s*)mirror_mode=demo\b/.test(document.cookie); } catch (e) { return false; } }
  function itemIsDemo(item) { var i = String(item); return /ZD8M57/.test(i) ? true : (/ZL4K29/.test(i) ? false : demoMode()); }   // account id in the item name wins; else the opened account
  function acctValue(field, demo, fig) {   // ACCOUNT stream fields (platform: FUNDS, EQUITY...; MyIG: AC_EQUITY, AC_AVAILABLE_CASH...); figures come from the server's virtual book of that account (Demo or Live)
    var u = String(field).toUpperCase().replace(/^AC_?/, ''), F = fig || {};
    function n(v) { return (v == null ? 0 : Number(v)).toFixed(2); }
    if (/WITHDRAW/.test(u)) return '0.00';                      // virtual funds cannot be withdrawn
    if (/^(FUNDS|NAV|CASH|BALANCE)$/.test(u)) return n(F.funds);
    if (/^(EQUITYNOW|EQUITY)$/.test(u)) return n(F.equity);
    if (/^(AVAILABLE_BALANCE|AVAILABLE_CASH|AVAILABLECASH|AVAILABLE_MARGIN|AVAILABLE)$/.test(u)) return n(F.available);
    if (/EQUITY_PCT/.test(u)) return F.equity ? n(100 * F.available / F.equity) : (demo ? '100.00' : '0.00');
    if (/PNL|PROFIT|LOSS|P_AND_L/.test(u)) return n(F.pnl);
    if (/DEPOSIT|MARGIN|EQUITY_USED|USED|EXPOSURE/.test(u)) return n(F.margin);
    if (/VALUE_OF|UNSETTLED|BOOK_COST/.test(u)) return '0.00';
    return null;
  }
  function ItemUpdate(item, pos, fields, values, changed, snapshot) {
    this._item = item; this._pos = pos; this._f = fields; this._v = values; this._c = changed; this._s = snapshot;
  }
  ItemUpdate.prototype.getItemName = function () { return this._item; };
  ItemUpdate.prototype.getItemPos = function () { return this._pos; };
  ItemUpdate.prototype.isSnapshot = function () { return !!this._s; };
  ItemUpdate.prototype.getValue = function (f) { var i = typeof f === 'number' ? f - 1 : this._f.indexOf(f); return i >= 0 && this._v[i] != null ? this._v[i] : null; };
  ItemUpdate.prototype.isValueChanged = function (f) { return this._c.indexOf(typeof f === 'number' ? this._f[f - 1] : f) >= 0; };
  ItemUpdate.prototype.forEachChangedField = function (cb) { for (var i = 0; i < this._f.length; i++) if (this._c.indexOf(this._f[i]) >= 0) cb(this._f[i], i + 1, this._v[i]); };
  ItemUpdate.prototype.forEachField = function (cb) { for (var i = 0; i < this._f.length; i++) cb(this._f[i], i + 1, this._v[i]); };

  function Subscription(mode, items, fields) {
    this._mode = mode; this._items = Array.isArray(items) ? items.slice() : (typeof items === 'string' ? [items] : []);
    this._fields = Array.isArray(fields) ? fields.slice() : (typeof fields === 'string' ? [fields] : []);
    this._ls = []; this._last = {}; this._lastA = {}; this._active = false; this._client = null;
    try { var k = String(this._items[0] || '').split(':')[0] + ' [' + this._mode + '] ' + this._fields.slice(0, 30).join(','); (global.__lsSeen = global.__lsSeen || {})[k] = (global.__lsSeen[k] || 0) + 1; (global.__lsItems = global.__lsItems || []).push(String(this._items[0] || '').slice(0, 60) + ' | ' + this._fields.slice(0, 60).join(',')); if (/^PRICE/.test(String(this._items[0]))) global.__lsPrice = { item: this._items[0], n: this._items.length, fields: this._fields.join(',') }; } catch (e) {}
    return tolerant(this);
  }
  Subscription.prototype.addListener = function (l) { this._ls.push(l); };
  Subscription.prototype.removeListener = function (l) { this._ls = this._ls.filter(function (x) { return x !== l; }); };
  Subscription.prototype.getListeners = function () { return this._ls.slice(); };
  Subscription.prototype.getItems = function () { return this._items.slice(); };
  Subscription.prototype.getFields = function () { return this._fields.slice(); };
  Subscription.prototype.getMode = function () { return this._mode; };
  Subscription.prototype.isActive = function () { return this._active; };
  Subscription.prototype.isSubscribed = function () { return this._active; };
  Subscription.prototype.getItemGroup = function () { return this._items.join(' '); };

  function Client(url, adapterSet) {
    var self = this;
    this._url = url; this._ls = []; this._subs = []; this._status = 'DISCONNECTED'; this._timer = null; this._busy = false;
    this._evTimer = null; this._evBusy = false; this._evLast = null; this._accSoon = null; this._evState = { demo: { busy: false, last: null }, live: { busy: false, last: null } };     // declared here: the tolerant proxy answers an unknown property with a (truthy) no-op function
    this.connectionDetails = tolerant({ _u: '', _p: '', setUser: function (u) { this._u = u; }, setPassword: function (p) { this._p = p; },
      getUser: function () { return this._u; }, getServerInstanceAddress: function () { return location.origin; }, setAdapterSet: function () {}, setServerAddress: function () {} });
    this.connectionOptions = tolerant({});
    return tolerant(this);
  }
  Client.prototype.addListener = function (l) { this._ls.push(l); };
  Client.prototype.removeListener = function (l) { this._ls = this._ls.filter(function (x) { return x !== l; }); };
  Client.prototype.getListeners = function () { return this._ls.slice(); };
  Client.prototype.getStatus = function () { return this._status; };
  Client.prototype._set = function (st) { this._status = st; this._ls.forEach(function (l) { l.onStatusChange && l.onStatusChange(st); }); };
  Client.prototype.connect = function () {
    var self = this; if (this._timer) return;
    this._set('CONNECTING');
    setTimeout(function () { self._set('CONNECTED:WS-STREAMING'); self._poll(); }, 60);
    this._timer = setInterval(function () { self._poll(); }, POLL_MS);
    this._evTimer = setInterval(function () { self._events(); }, 1000);
  };
  Client.prototype.disconnect = function () { clearInterval(this._timer); this._timer = null; clearInterval(this._evTimer); this._evTimer = null; this._set('DISCONNECTED'); };
  Client.prototype.subscribe = function (sub) {
    sub._client = this; sub._active = true; this._subs.push(sub);
    sub._ls.forEach(function (l) { l.onSubscription && l.onSubscription(); });
    if (this._status.indexOf('CONNECTED') === 0) this._poll();
    if (ACCT_RE.test(String(sub._items[0] || ''))) { var me = this; if (!me._accSoon) me._accSoon = setTimeout(function () { me._accSoon = null; me._accounts(); }, 80); }
  };
  var ACCT_RE = /^(ACCOUNT|AC)(:|$)|^V2-AD-.*(ZL4K29|ZD8M57)|(ZL4K29|ZD8M57)$/;      // account-figure subscriptions (platform: ACCOUNT, MyIG: V2-AD-...|ACC.<account id>)
  var OPS_RE = /^V2-M-MESSAGE_EVENT_HANDLER\|[A-Z0-9]+-OP-JSON/;          // open-position messages
  Client.prototype._accounts = function () {                              // one request for every account subscription
    var me = this, subs = this._subs.filter(function (s) { return s._active && ACCT_RE.test(String(s._items[0] || '')); });
    if (!subs.length) return;
    fetch('/_mirror/account', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return {}; })
      .then(function (fig) { subs.forEach(function (s) { me._accountDispatch(s, fig || {}); }); });
  };
  Client.prototype._accountDispatch = function (sub, fig) {               // deliver the account figures of one subscription (only what changed)
    var f = sub._fields; sub._lastA = sub._lastA || {};
    sub._items.forEach(function (item, idx) {
      var demo = itemIsDemo(item), figs = demo ? fig : (fig.live || {}), vals = f.map(function (x) { return acctValue(x, demo, figs); });
      var prev = sub._lastA[item], changed = [];
      f.forEach(function (x, i) { if (vals[i] != null && (!prev || prev[i] !== vals[i])) changed.push(x); });
      if (!changed.length) return;
      sub._lastA[item] = vals;
      var upd = new ItemUpdate(item, idx + 1, f, vals, changed, !prev);
      sub._ls.forEach(function (l) { try { l.onItemUpdate && l.onItemUpdate(upd); } catch (e) { if (global.console) console.error(e); } });
    });
  };
  Client.prototype._events = function () {                                // each account's position / order events -> the platform's own message subscriptions
    var me = this;
    ['demo', 'live'].forEach(function (mode) { me._eventsOf(mode); });
  };
  Client.prototype._eventsOf = function (mode) {
    var me = this, WO_RE = /^V2-M-MESSAGE_EVENT_HANDLER\|[A-Z0-9]+-WO-JSON/, acct = mode === 'live' ? /ZL4K29/ : /ZD8M57/, st = me._evState[mode];
    var subs = this._subs.filter(function (s) { var it = String(s._items[0] || ''); return s._active && acct.test(it) && (OPS_RE.test(it) || WO_RE.test(it)); });
    if (!subs.length || st.busy) return;
    st.busy = true;
    fetch('/_mirror/events?mode=' + mode + '&since=' + (st.last == null ? -1 : st.last), { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (res) {
      var first = st.last == null; st.last = Math.max(st.last == null ? 0 : st.last, res.last || 0);
      if (first) return;                                                  // what already existed comes from the lists, not from messages
      (res.events || []).forEach(function (ev) {
        var field = ev.ch === 'WO' ? 'WOU' : 'OPU', msg = field + '|' + JSON.stringify({ header: { contentType: (ev.ch === 'WO' ? 'workingorder.' : 'position.') + ev.kind }, body: ev.body });
        subs.forEach(function (sub) {
          var it = String(sub._items[0]); if ((ev.ch === 'WO') !== WO_RE.test(it)) return;
          var f = sub._fields.length ? sub._fields : [field], upd = new ItemUpdate(sub._items[0], 1, f, f.map(function () { return msg; }), f, false);
          sub._ls.forEach(function (l) { try { l.onItemUpdate && l.onItemUpdate(upd); } catch (e) { if (global.console) console.error(e); } });
        });
      });
    }).catch(function () {}).then(function () { st.busy = false; });
  };
  Client.prototype.unsubscribe = function (sub) {
    this._subs = this._subs.filter(function (x) { return x !== sub; }); sub._active = false;
    sub._ls.forEach(function (l) { l.onUnsubscription && l.onUnsubscription(); });
  };
  Client.prototype.getSubscriptions = function () { return this._subs.slice(); };
  Client.prototype.sendMessage = function () {};
  Client.prototype._poll = function () {
    var self = this; if (this._busy) return;
    this._accounts();
    var want = {}; this._subs.forEach(function (s) { s._items.forEach(function (it) { if (/^(MARKET_V4|PRICE):|^V2-F-[A-Z,]+\|./.test(String(it))) want[it] = 1; }); });
    var items = Object.keys(want); if (!items.length) return;
    this._busy = true;
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: items }) })
      .then(function (r) { return r.json(); })
      .then(function (res) { self._dispatch(res && res.items || {}); })
      .catch(function () {})
      .then(function () { self._busy = false; });
  };
  Client.prototype._dispatch = function (rows) {
    this._subs.slice().forEach(function (sub) {
      sub._items.forEach(function (item, idx) {
        var row = rows[item]; if (!row) return;
        var vals = sub._fields.map(function (f) {
          var u = String(f).toUpperCase(), m = /^(BID|ASK)PRICE\d$/.exec(u);                  // price tiers: a flat book at the quoted price
          if (m) { var px = row[m[1] === 'BID' ? 'bid' : 'offer']; return px != null ? String(px) : null; }
          if (/^(BID|ASK)SIZE\d$/.test(u)) return '10000000';
          if (/^(BID|ASK)QUOTEID$/.test(u)) return 'mirror-quote';
          var k = MAP[lc(f)]; return k && row[k] != null ? String(row[k]) : null;
        });
        var prev = sub._last[item], snapshot = !prev, changed = [];
        sub._fields.forEach(function (f, i) { if (vals[i] != null && (!prev || prev[i] !== vals[i])) changed.push(f); });
        if (!changed.length) return;
        sub._last[item] = vals;
        var upd = new ItemUpdate(item, idx + 1, sub._fields, vals, changed, snapshot);
        sub._ls.forEach(function (l) { try { l.onItemUpdate && l.onItemUpdate(upd); } catch (e) { if (global.console) console.error(e); } });
      });
    });
  };
  var statics = { setLoggerProvider: function () {}, addCookies: function () {}, getCookies: function () { return []; }, setCookies: function () {} };
  Object.keys(statics).forEach(function (k) { Client[k] = statics[k]; });
  global.__mirrorLS = { LightstreamerClient: Client, Subscription: Subscription };     // MyIG's vendors.js picks its streaming classes from here (patch_local_env.py)
  global.Lightstreamer = tolerant({ LightstreamerClient: Client, Subscription: Subscription, ConsoleLoggerProvider: function () {}, ConsoleAppender: function () {}, SimpleLoggerProvider: function () {}, ItemUpdate: ItemUpdate });

  // Temporary: report once what this page actually subscribed to, so the server can see which item names and fields
  // are wanted (the chart's deal prices depend on getting the ones it asks for).  Names only, no prices.
  try {
    setTimeout(function () {
      var seen = (global.__lsItems || []).slice(0, 60);
      if (!seen.length || !global.fetch) return;
      global.fetch('/_mirror/debug/subs', { method: 'POST', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: seen }) }).catch(function () {});
    }, 12000);
  } catch (e) {}
})(typeof window !== 'undefined' ? window : this);
