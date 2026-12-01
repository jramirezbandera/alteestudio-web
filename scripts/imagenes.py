"""Genera las imágenes web (WebP) a partir de las fotos originales.

Uso (desde la carpeta web/):   python scripts/imagenes.py

Lee   ../IMAGENES PROYECTOS/<carpeta>/   y   ../fotos equipo/
Escribe  public/img/<slug>/NN.webp (grande) y NN-m.webp (miniatura)
y  src/data/imagenes.json  con las medidas de cada foto.

Para añadir un proyecto: crea su carpeta de fotos, añade una entrada en
PROYECTOS (aquí) y su ficha en src/data/proyectos.js, y vuelve a ejecutar.
La primera foto de la lista "orden" es la portada. Las fotos que no estén en
"orden" se añaden después por orden alfabético, salvo las de "excluir".

Fotos mejoradas: si existe ../IMAGENES PROYECTOS MEJORADAS/<carpeta>/<mismo nombre>,
se usa esa en vez del original (son las retocadas con IA en Higgsfield). Para
volver al original de una foto, borra su copia de la carpeta MEJORADAS.
"""
import json
import os
import sys
from PIL import Image, ImageOps

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIGEN = os.path.join(RAIZ, '..', 'IMAGENES PROYECTOS')
MEJORADAS = os.path.join(RAIZ, '..', 'IMAGENES PROYECTOS MEJORADAS')
EQUIPO = os.path.join(RAIZ, '..', 'fotos equipo')
DESTINO = os.path.join(RAIZ, 'public', 'img')
DATOS = os.path.join(RAIZ, 'src', 'data', 'imagenes.json')

GRANDE, MINI = 1920, 900

PROYECTOS = {
    'viviendas-benahavis': {
        'carpeta': '12 viviendas en Benahavis',
        'orden': ['IMG_0956.jpg', 'IMG_0951.jpg', 'IMG_0970.jpg', 'IMG_0967.jpg', 'IMG_1011.jpg', 'IMG_1045.jpg', 'IMG_0989.jpg'],
    },
    'vivienda-puertosol': {
        'carpeta': 'Vivienda en Puertosol',
        'orden': ['obra-patio-fachada.jpg'],
        'excluir': ['render-puerto-de-la-torre.jpg'],
    },
    'vivienda-baviera-golf': {
        'carpeta': 'Vivienda adosada en Baviera Golf',
        'orden': ['2025-08-20 16.45.21.jpg', '2025-08-20 16.48.01.jpg', '2025-08-24 10.13.37.jpg', '2025-08-20 16.47.47.jpg'],
    },
    'vivienda-torre-del-mar': {
        'carpeta': 'Vivienda en torre del mar',
        'orden': ['2024-03-05 14.53.59.jpg', '2024-03-05 14.47.37.jpg', '2024-03-05 14.53.47.jpg'],
    },
    'viviendas-mora-y-cabrera': {
        'carpeta': '9 viviendas en calle Mora y cabrera',
        'orden': ['Dia bueno.jpg', 'vista-calle-lateral.jpg', 'vista-terraza-esquina.jpg', 'detalle-esquina.jpg', 'Noche bueno.jpg'],
    },
    'apartamentos-turisticos-c36': {
        'carpeta': 'Apartamentos turisticos C36',
        'orden': ['Captura de pantalla 2026-09-03 101203.png', 'IMG-20241202-WA0004.jpg', 'c36-estudio.jpg', 'c36-dormitorio.jpg', 'c36-patio.jpg', 'Captura de pantalla 2026-09-03 101125.png', 'Captura de pantalla 2026-09-03 101051.png'],
        'excluir': ['Captura de pantalla 2026-09-03 101244.png'],
    },
    'vivienda-velez-malaga': {
        'carpeta': 'Vivienda adosada en Velez Malaga',
        'orden': ['IMG-20250328-WA0083.jpg', 'IMG-20250328-WA0008.jpg', 'IMG-20250328-WA0040.jpg', 'IMG-20250328-WA0017.jpg'],
    },
    'reforma-rincon-de-la-victoria': {
        'carpeta': 'Reforma y ampliacion de vivienda unifamiliar en el rincon',
        'orden': ['reforma-vivienda-rincon-victoria-3.jpg', 'reforma-vivienda-rincon-victoria-6.jpg'],
    },
    'vivienda-monteazul': {
        'carpeta': 'Legalizacion y terminacion de vivienda en monteazul',
        'orden': ['ampliacion-vivienda-unifamiliar-monteazul-1-pjana4r1249j01duw0tpq6t532k7dgtf6g1l15iong.jpg', '20210720_192313.jpg', 'IMG_20211014_165022.jpg'],
    },
    'ampliacion-caleta-de-velez': {
        'carpeta': 'AMPLIACION CALETA DE VELEZ',
        'orden': ['IMG_20190617_095003.jpg', 'IMG_20190617_094914.jpg', 'IMG_20190617_094159.jpg'],
    },
    'restaurante-pedregalejo': {
        'carpeta': 'Restaurante en Pedregalejo',
        'orden': ['render.jpeg'],
    },
    'restaurante-primera-linea': {
        'carpeta': 'Terminacion de obra chiringuito antonio',
        'orden': ['1.png', '4.jpg', '3.jpg', '5.jpg'],
    },
    'academia-kids-and-us': {
        'carpeta': 'Academias Kid & Us',
        'orden': ['alte-estudio-academia-1-osu2vjx47qg2ys4b1484qo5siuxilfvgv77lsmds98.jpg', 'alte-estudio-academia-5.jpg'],
    },
    'modulos-cuevas-de-nerja': {
        'carpeta': 'Adecuacion de modulos de madera para las Cuevas de Nerja',
        'orden': ['WhatsApp Image 2025-02-27 at 09.02.58 (1).jpeg'],
    },
    'mercado-ciudad-jardin': {
        'carpeta': 'mercado ciudad jardin',
        'orden': ['_DSC0003.JPG', '_DSC0006.JPG', 'IMG-20161216-WA0005.jpg'],
    },
}

EXT = ('.jpg', '.jpeg', '.png')


def guardar(im, ruta, lado, calidad):
    copia = im.copy()
    copia.thumbnail((lado, lado), Image.LANCZOS)
    copia.save(ruta, 'WEBP', quality=calidad, method=6)
    return copia.size


def abrir(ruta):
    return ImageOps.exif_transpose(Image.open(ruta)).convert('RGB')


def main():
    salida = {}
    for slug, cfg in PROYECTOS.items():
        carpeta = os.path.join(ORIGEN, cfg['carpeta'])
        if not os.path.isdir(carpeta):
            print('FALTA la carpeta', cfg['carpeta'])
            continue
        todas = set(f for f in os.listdir(carpeta) if f.lower().endswith(EXT))
        # Imágenes que solo existen en MEJORADAS (vistas nuevas generadas con IA).
        extra = os.path.join(MEJORADAS, cfg['carpeta'])
        if os.path.isdir(extra):
            todas |= set(f for f in os.listdir(extra) if f.lower().endswith(EXT))
        todas = sorted(todas)
        orden = [f for f in cfg.get('orden', []) if f in todas]
        for f in cfg.get('orden', []):
            if f not in todas:
                print('  aviso: no existe', slug, f)
        resto = [f for f in todas if f not in orden and f not in cfg.get('excluir', [])]
        dest = os.path.join(DESTINO, slug)
        os.makedirs(dest, exist_ok=True)
        fotos = []
        mejoradas = 0
        for i, f in enumerate(orden + resto, 1):
            ruta = os.path.join(MEJORADAS, cfg['carpeta'], f)
            if os.path.isfile(ruta):
                mejoradas += 1
            else:
                ruta = os.path.join(carpeta, f)
            im = abrir(ruta)
            n = f'{i:02d}'
            w, h = guardar(im, os.path.join(dest, n + '.webp'), GRANDE, 80)
            guardar(im, os.path.join(dest, n + '-m.webp'), MINI, 74)
            fotos.append({'src': f'/img/{slug}/{n}.webp', 'mini': f'/img/{slug}/{n}-m.webp', 'w': w, 'h': h})
        # Borra WebP sobrantes de una versión anterior con más fotos.
        validos = {f'{i:02d}{s}.webp' for i in range(1, len(fotos) + 1) for s in ('', '-m')}
        for f in os.listdir(dest):
            if f.endswith('.webp') and f not in validos:
                os.remove(os.path.join(dest, f))
        salida[slug] = fotos
        print(f'{slug}: {len(fotos)} fotos ({mejoradas} mejoradas)')

    if os.path.isdir(EQUIPO):
        dest = os.path.join(DESTINO, 'equipo')
        os.makedirs(dest, exist_ok=True)
        for f in sorted(os.listdir(EQUIPO)):
            if f.lower().endswith(EXT):
                nombre = f[:2] + '.webp'
                abrir(os.path.join(EQUIPO, f)).save(os.path.join(dest, nombre), 'WEBP', quality=84, method=6)
        print('equipo: ok')

    os.makedirs(os.path.dirname(DATOS), exist_ok=True)
    with open(DATOS, 'w', encoding='utf-8') as fh:
        json.dump(salida, fh, indent=1)
    return 0


if __name__ == '__main__':
    sys.exit(main())
