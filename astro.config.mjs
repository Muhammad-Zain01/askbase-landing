// @ts-check
import starlight from '@astrojs/starlight';
import {defineConfig} from 'astro/config';

export default defineConfig({
  // Set SITE_URL at build time to get canonical URLs and a sitemap.
  site: process.env.SITE_URL || undefined,
  integrations: [
    starlight({
      title: 'AskBase',
      description: 'Developer documentation for AskBase, an open-source AI agent with your knowledge, tools and evaluations.',
      logo: {src: './src/assets/mark.svg'},
      favicon: '/favicon.svg',
      head: [{tag: 'meta', attrs: {name: 'author', content: 'Muhammad Zain'}}],
      pagefind: true,
      components: {
        Footer: './src/components/DocsFooter.astro',
        PageTitle: './src/components/DocsPageTitle.astro',
        Header: './src/components/DocsHeader.astro',
      },
      expressiveCode: {
        defaultProps: {frame: 'code'},
        styleOverrides: {
          borderRadius: '6px',
          borderColor: 'var(--docs-rule)',
          codeFontSize: '0.8125rem',
          codePaddingBlock: '0.625rem',
          codePaddingInline: '0.875rem',
          frames: {shadowColor: 'transparent'},
        },
      },
      social: [{icon: 'github', label: 'GitHub', href: 'https://github.com/Muhammad-Zain01/askbase'}],
      customCss: ['@fontsource-variable/geist', '@fontsource-variable/geist-mono', './src/styles/docs.css'],
      sidebar: [
        {
          label: 'Get started',
          items: [{slug: 'docs', label: 'Overview'}, 'docs/quickstart', 'docs/installation', 'docs/configuration', 'docs/troubleshooting'],
        },
        {
          label: 'Build your assistant',
          items: ['docs/guides/sources', 'docs/guides/chat', 'docs/guides/evaluations', 'docs/guides/publishing'],
        },
        {
          label: 'Channels',
          items: ['docs/guides/web-chat', 'docs/guides/widget', 'docs/guides/messaging', 'docs/guides/voice', 'docs/guides/visitors'],
        },
        {
          label: 'Tools & integrations',
          items: ['docs/guides/web-tools', 'docs/guides/twenty', 'docs/guides/monid', 'docs/guides/remote-tools'],
        },
        {
          label: 'Workspace',
          items: ['docs/guides/dashboard', 'docs/guides/agents', 'docs/guides/observability', 'docs/guides/teams'],
        },
        {
          label: 'API reference',
          collapsed: true,
          items: [
            'docs/api/overview',
            'docs/api/authentication',
            'docs/api/responses',
            'docs/api/feedback',
            'docs/api/public',
            'docs/api/openai',
            'docs/api/errors',
            'docs/api/rate-limits',
          ],
        },
        {
          label: 'Develop',
          collapsed: true,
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
