import re

with open("index.html", "r", encoding="utf-8") as f:
    html = f.read()

# 1. Backgrounds & Body
html = html.replace('background-color: #121212;', 'background-color: #F9F9F4; background-image: url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.04\'/%3E%3C/svg%3E");')
html = html.replace('color: #ffffff;', 'color: #1A1A1A;')

# 2. Navigation
html = html.replace('background: rgba(18, 18, 18, 0.85);', 'background: rgba(249, 249, 244, 0.85);')
html = html.replace('border-bottom: 1px solid rgba(255, 255, 255, 0.08);', 'border-bottom: 1px solid rgba(0, 0, 0, 0.08);')
html = html.replace('color: #fff;', 'color: #1A1A1A;') # nav_btn, global text

# 3. Header & Toggle
html = html.replace('border-bottom: 1px solid rgba(255, 255, 255, 0.1);', 'border-bottom: 1px solid rgba(0, 0, 0, 0.1);')
html = html.replace('border: 1px solid rgba(255, 255, 255, 0.2);', 'border: 1px solid rgba(0, 0, 0, 0.2);')
html = html.replace('background: rgba(255, 255, 255, 0.1);', 'background: rgba(0, 0, 0, 0.08);')
html = html.replace('color: #aaa;', 'color: #444;')
html = html.replace('color: #ddd;', 'color: #333;')
html = html.replace('color: #ccc;', 'color: #555;')
html = html.replace('color: #888;', 'color: #777;')

# 4. Editorial Course (Open Book Spread)
html = html.replace('.editorial_course__b3oo8 {\n      display: grid;', '.editorial_course__b3oo8 {\n      display: grid;\n      background: #FDFDF9;\n      margin: 40px clamp(20px, 4vw, 60px);\n      border-radius: 6px;\n      box-shadow: 0 15px 35px rgba(0,0,0,0.06), 0 5px 15px rgba(0,0,0,0.03);\n      border: 1px solid rgba(0,0,0,0.04);')
html = html.replace('border-right: 1px solid rgba(255, 255, 255, 0.1);', 'border-right: 1px solid rgba(0, 0, 0, 0.05);\n      box-shadow: inset -25px 0 25px -25px rgba(0,0,0,0.15);')
html = html.replace('border-bottom: 1px solid rgba(255, 255, 255, 0.1);', 'border-bottom: 1px solid rgba(0, 0, 0, 0.1);')
html = html.replace('border-top: 1px solid rgba(255, 255, 255, 0.08);', 'border-top: 1px solid rgba(0, 0, 0, 0.08);')
html = html.replace('background: #0a0a0a;', 'background: transparent;\n      box-shadow: inset 25px 0 25px -25px rgba(0,0,0,0.15);')

# 5. Grid Course (Closed Book / Pages)
html = html.replace('background: rgba(255, 255, 255, 0.1);', 'background: rgba(0, 0, 0, 0.03);\n      padding: 20px;\n      gap: 20px;')
html = html.replace('background: #121212;', 'background: #FDFDF9;\n      border-radius: 6px;\n      border: 1px solid rgba(0,0,0,0.04);\n      box-shadow: inset 20px 0 20px -20px rgba(0,0,0,0.1), 0 10px 20px rgba(0,0,0,0.04);')

# 6. Buttons & Misc UI
html = html.replace('border: 1px solid rgba(255, 255, 255, 0.3);', 'border: 1px solid rgba(0, 0, 0, 0.3);')
html = html.replace('background: rgba(255, 255, 255, 0.05);', 'background: rgba(0, 0, 0, 0.05);')
html = html.replace('border-color: #fff;', 'border-color: #1A1A1A;')

# 7. Footer
html = html.replace('background: #0c0c0c;', 'background: #F4F4EE;')
html = html.replace('border-bottom: 1px solid rgba(255, 255, 255, 0.3);', 'border-bottom: 1px solid rgba(0, 0, 0, 0.3);')

# 8. HTML inline color replacements
html = html.replace('color: #fff;', 'color: #1A1A1A;')
html = html.replace('color:#fff;', 'color:#1A1A1A;')
html = html.replace('color:#ccc;', 'color:#555;')
html = html.replace('fill="#fff"', 'fill="#1A1A1A"')
html = html.replace('style="color:#888;', 'style="color:#777;')
html = html.replace('background: rgba(18, 18, 18, 0.85);', 'background: rgba(249, 249, 244, 0.85);')

with open("index.html", "w", encoding="utf-8") as f:
    f.write(html)
