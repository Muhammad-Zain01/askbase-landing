// @ts-check
import starlight from '@astrojs/starlight';
import {defineConfig} from 'astro/config';

export default defineConfig({
  // Set SITE_URL at build time to get canonical URLs and a sitemap.
  site: process.env.SITE_URL || undefined,
  integrations: [
    starlight({
      title: 'AskBase',
      description: 'Developer documentation for AskBase, a self-hosted assistant that cites its sources.',
      logo: {src: './src/assets/mark.svg'},
      favicon: '/favicon.svg',
      social: [{icon: 'github', label: 'GitHub', href: 'https://github.com/Muhammad-Zain01/askbase'}],
      customCss: ['@fontsource-variable/geist', '@fontsource-variable/geist-mono', './src/styles/docs.css'],
      sidebar: [
        {
          label: 'Get started',
          items: ['docs', 'docs/quickstart', 'docs/installation', 'docs/configuration'],
        },
        {
          label: 'Use AskBase',
          items: [
            'docs/guides/sources',
            'docs/guides/chat',
            'docs/guides/web-tools',
            'docs/guides/evaluations',
            'docs/guides/publishing',
            'docs/guides/widget',
            'docs/guides/visitors',
            'docs/guides/teams',
          ],
        },
        {
          label: 'HTTP API',
          items: [
            'docs/api/overview',
            'docs/api/authentication',
            'docs/api/responses',
            'docs/api/feedback',
            'docs/api/public',
            'docs/api/errors',
            'docs/api/rate-limits',
          ],
        },
        {
          label: 'Develop',
          items: [
            'docs/develop/architecture',
            'docs/develop/local-development',
            'docs/develop/adding-tools',
            'docs/develop/security',
          ],
        },
      ],
    }),
  ],
});
