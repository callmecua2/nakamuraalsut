// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://nakamuraalamsutera.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        const { pathname } = new URL(page);
        const normalized = pathname.replace(/\/+$/, '') || '/';
        return (
          normalized !== '/404' &&
          normalized !== '/draft' &&
          !normalized.startsWith('/draft/')
        );
      },
      serialize: (item) => {
        const url = new URL(item.url);
        if (url.pathname !== '/' && url.pathname.endsWith('/')) {
          url.pathname = url.pathname.replace(/\/+$/, '');
          item.url = url.toString();
        }
        return item;
      },
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Atkinson',
      cssVariable: '--font-atkinson',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          {
            // Ganti ke .woff2 hanya setelah file hasil konversi tersedia di folder ini
            src: ['./src/assets/fonts/atkinson-regular.woff'],
            weight: 400,
            style: 'normal',
            display: 'swap',
          },
          {
            src: ['./src/assets/fonts/atkinson-bold.woff'],
            weight: 700,
            style: 'normal',
            display: 'swap',
          },
        ],
      },
    },
  ],
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
});



// // @ts-check

// import mdx from '@astrojs/mdx';
// import sitemap from '@astrojs/sitemap';
// import { defineConfig, fontProviders } from 'astro/config';

// import vercel from '@astrojs/vercel';

// export default defineConfig({
//   site: 'https://nakamuraalamsutera.com',
//   integrations: [mdx(), sitemap()],
//   output : "static",
//   trailingSlash : "never",
//   fonts: [
//       {
//           provider: fontProviders.local(),
//           name: 'Atkinson',
//           cssVariable: '--font-atkinson',
//           fallbacks: ['sans-serif'],
//           options: {
//               variants: [
//                   {
//                       src: ['./src/assets/fonts/atkinson-regular.woff'],
//                       weight: 400,
//                       style: 'normal',
//                       display: 'swap',
//                   },
//                   {
//                       src: ['./src/assets/fonts/atkinson-bold.woff'],
//                       weight: 700,
//                       style: 'normal',
//                       display: 'swap',
//                   },
//               ],
//           },
//       },
// 	],

//   adapter: vercel({
//     webAnalytics: {
//       enabled: true,
//     },
//   }),
// });