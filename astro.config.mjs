import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URLs de la web antigua (WordPress) → fichas nuevas
const antiguas = {
  '/proyectos/academia-kid-and-us': '/proyectos/academia-kids-and-us/',
  '/proyectos/ampliacion-vivienda-unifamiliar-wim': '/proyectos/ampliacion-caleta-de-velez/',
  '/proyectos/ampliacion-vivienda-unifamiliar': '/proyectos/vivienda-monteazul/',
  '/proyectos/ampliacion-y-reforma-vivienda-unifamiliar': '/proyectos/reforma-rincon-de-la-victoria/',
  '/proyectos/chiringuito-chilches-velez-malaga': '/proyectos/restaurante-primera-linea/',
  '/proyectos/tienda-bicicletas-ciclohobby': '/proyectos/',
  '/proyectos/vivienda-unifamiliar-aislada-torre-del-mar': '/proyectos/vivienda-torre-del-mar/',
  '/proyectos/vivienda-unifamiliar-calle-cerraja': '/proyectos/vivienda-puertosol/',
  '/proyectos/viviendas-unifamiliares-velez-malaga': '/proyectos/vivienda-velez-malaga/',
  '/politica-de-cookies': '/politica-privacidad/',
};

export default defineConfig({
  site: 'https://www.alteestudio.com',
  trailingSlash: 'always',
  redirects: antiguas,
  integrations: [sitemap()],
});
