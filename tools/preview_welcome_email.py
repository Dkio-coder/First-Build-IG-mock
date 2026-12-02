"""Render the welcome email to an HTML file for a browser preview (images embedded).   usage: preview_welcome_email.py [first name] [origin] [out.html]"""
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import welcome

first = sys.argv[1] if len(sys.argv) > 1 else 'Alex'
origin = sys.argv[2] if len(sys.argv) > 2 else 'https://your-app.vercel.app'
out = sys.argv[3] if len(sys.argv) > 3 else '/tmp/welcome_preview.html'
subject, html, text, images = welcome.render(first, origin, 'data')
open(out, 'w', encoding='utf-8').write(html)
print('subject:', subject)
print('wrote', out, '(%d KB)' % (len(html) // 1024))
