# alteestudio.com

Web de ALTE Estudio (Málaga). Sitio estático hecho con [Astro](https://astro.build) y publicado en GitHub Pages.

## Trabajar en local

```
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Teléfonos, correo, dirección, equipo, servicios | `src/data/sitio.js` |
| Fichas de proyecto (título, año, lugar, textos, orden) | `src/data/proyectos.js` |
| Fotos de proyecto (orden, portada, exclusiones) | `scripts/imagenes.py` |
| Colores, tipografías y maquetación | `src/styles/global.css` |
| Aviso legal y privacidad | `src/pages/politica-privacidad.astro` |

Las fichas con un campo `revisar` en `proyectos.js` son un borrador: hay que comprobar año, lugar y texto.

## Añadir o cambiar fotos

Las fotos originales no están en el repositorio. Viven en la carpeta `IMAGENES PROYECTOS/`, junto a este proyecto. Para regenerar las versiones web (necesita Python con Pillow):

```
npm run imagenes
```

La primera foto de la lista `orden` de cada proyecto es su portada.

## Publicación

Cada `git push` a `main` compila y publica la web (`.github/workflows/deploy.yml`). El dominio `www.alteestudio.com` se configura en Settings → Pages del repositorio.
