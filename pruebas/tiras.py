"""tiras.py — parte una captura de página completa en tiras legibles.
Uso: python pruebas/tiras.py pruebas/shots/home-desktop.png [alto_tira=2000] [ancho_salida=1100]
Salida: <archivo>_t0.jpg, _t1.jpg, …"""
import sys
from PIL import Image
f = sys.argv[1]; H = int(sys.argv[2]) if len(sys.argv) > 2 else 2000; W = int(sys.argv[3]) if len(sys.argv) > 3 else 1100
im = Image.open(f).convert('RGB'); w, h = im.size; n = 0
for y in range(0, h, H):
    c = im.crop((0, y, w, min(y + H, h)))
    if w > W: c = c.resize((W, int(c.size[1] * W / w)))
    c.save(f.rsplit('.', 1)[0] + f'_t{n}.jpg', quality=82); n += 1
print(f, w, h, n, 'tiras')
