import { defineConfig } from "astro/config";
import trustKit, { pageDates } from "./src/integrations/trust-kit.mjs";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://arabiaexpat.com",
  trailingSlash: "always",
  integrations: [
    trustKit({ lang: 'en', siteUrl: 'https://arabiaexpat.com', siteName: 'Arabia Expat', founded: '2026-06-24', about: '/about/', method: '/methodology/',
               // Données d'une page de route dynamique : sa date ne bouge que si SES données changent.
               dataFor: (p) => {
                 const t = p.match(/^\/(uae|qatar|saudi-arabia)\/([a-z-]+)\/$/);
                 if (t) return [`src/data/${t[1] === 'saudi-arabia' ? 'saudi' : t[1]}/thematic/${t[2]}.ts`];
                 if (p.startsWith('/compare/')) return ['src/data/comparisons.ts'];
                 if (p.startsWith('/uae/salaries/')) return ['src/data/uae/salaries.ts'];
                 if (p.startsWith('/relocating-from/')) return ['src/data/corridors.ts', 'src/data/origin-costs.ts', 'src/data/destination-cities.ts', 'src/lib/resume-corridor.ts'];
                 return null;
               },
               disclaimer: 'Relocation budgets and visa steps are guidance: entry and residence decisions belong to ICP, GDRFA, the Qatar Ministry of Interior or Jawazat, and fees change without notice.' }),
    react(),
    // lastmod = date de trust-kit pour cette page (dernier vrai changement de son contenu)
    sitemap({ serialize: (item) => { const d = pageDates.get(new URL(item.url).pathname); if (d) item.lastmod = d; return item; } }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  redirects: {
    "/uae/": "/uae/guide/",
    "/qatar/": "/qatar/guide/",
    "/saudi-arabia/": "/saudi-arabia/guide/",
    "/uae/visa-guide/": "/uae/visa/",
    "/qatar/visa-guide/": "/qatar/visa/",
    "/saudi-arabia/visa-guide/": "/saudi-arabia/visa/",
  },
});
