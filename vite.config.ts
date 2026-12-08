import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import {
  buildHomeJsonLdScripts,
  buildRobotsTxt,
  buildSitemapXml,
  generateSeoArtifacts,
  renderGscMetaTag,
  resolveSiteUrl,
} from './scripts/generate-seo.mjs';

function dynamicSeoPlugin(env: Record<string, string>): Plugin {
  const configuredSiteUrl = resolveSiteUrl(
    env.SITE_URL || env.VITE_SITE_URL || env.APP_URL
  );
  const gscMeta = renderGscMetaTag(env.VITE_GSC_VERIFICATION);

  return {
    name: 'leandrotv-dynamic-seo',

    buildStart() {
      generateSeoArtifacts({
        includeDist: false,
        siteUrl: configuredSiteUrl,
      });
    },

    transformIndexHtml(html) {
      const homeJsonLd = buildHomeJsonLdScripts(configuredSiteUrl);
      return html
        .replaceAll('__SITE_URL__', configuredSiteUrl)
        .replace('<!-- __GSC_META__ -->', gscMeta)
        .replace('<!-- __HOME_JSONLD__ -->', homeJsonLd);
    },

    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const reqPath = (req.url || '').split('?')[0];

        if (reqPath === '/sitemap.xml') {
          const proto =
            (req.headers['x-forwarded-proto'] as string | undefined)?.split(',')[0] ||
            'http';
          const host = req.headers.host;
          const requestOrigin =
            env.SITE_URL || env.VITE_SITE_URL
              ? configuredSiteUrl
              : host
                ? `${proto}://${host}`
                : configuredSiteUrl;

          const xml = buildSitemapXml(requestOrigin);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(xml);
          return;
        }

        if (reqPath === '/robots.txt') {
          const proto =
            (req.headers['x-forwarded-proto'] as string | undefined)?.split(',')[0] ||
            'http';
          const host = req.headers.host;
          const requestOrigin =
            env.SITE_URL || env.VITE_SITE_URL
              ? configuredSiteUrl
              : host
                ? `${proto}://${host}`
                : configuredSiteUrl;

          const txt = buildRobotsTxt(requestOrigin);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(txt);
          return;
        }

        next();
      });
    },

    closeBundle() {
      generateSeoArtifacts({
        includeDist: true,
        siteUrl: configuredSiteUrl,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss(), dynamicSeoPlugin(env)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
