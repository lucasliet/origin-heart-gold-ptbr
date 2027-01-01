// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
// Declared in package.json (Starlight also depends on it); configured here so the sitemap can leave out noindex pages
// and carry <lastmod>.
import sitemap from "@astrojs/sitemap";
import { REPO_URL, SITE_URL, BASE, PREVIEW, GOOGLE_VERIFICATION, BING_VERIFICATION } from "./site.config.mjs";
import { excludedPaths, lastmodByPath, lastmodFor } from "./sitemap-config.mjs";
// Astro's own Markdown processor (a dependency of astro), extended with one hast plugin.
import { satteri } from "@astrojs/markdown-satteri";
import ohgA11y from "./src/lib/rehype-a11y.mjs";

const base = BASE.endsWith("/") ? BASE : BASE + "/";
const sitemapExcluded = excludedPaths();
const sitemapDates = lastmodByPath();
/** A sitemap URL -> its path without the site and base ("/pokemon/cyndaquil/"). */
const sitePath = (url) => "/" + new URL(url).pathname.slice(base.length);
const DISCORD_URL = "https://discord.gg/sQY2udrQS";

export default defineConfig({
  site: SITE_URL,
  base,
  trailingSlash: "always",
  // Table names and lang tags for Chinese/Japanese text in Markdown and MDX pages (src/lib/rehype-a11y.mjs).
  markdown: { processor: satteri({ hastPlugins: [ohgA11y] }) },
  integrations: [
    sitemap({
      filter: (page) => !sitemapExcluded.has(sitePath(page)),
      serialize: (item) => {
        const lastmod = lastmodFor(sitemapDates, sitePath(item.url));
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    starlight({
      title: "Origin HeartGold PT-BR",
      description:
        "O site oficial da tradução em português brasileiro de Pokémon Origin HeartGold (起源心金) v4.0.3: patch PT-BR, detonado e guia de missões, Pokédex, locais, itens e treinadores.",
      defaultLocale: "root",
      locales: {
        root: {
          label: "Português (Brasil)",
          lang: "pt-BR",
        },
      },
      social: [
        { icon: "github", label: "GitHub", href: REPO_URL },
        { icon: "discord", label: "Discord", href: DISCORD_URL },
      ],
      routeMiddleware: "./src/routeData.ts",
      customCss: ["./src/styles/custom.css"],
      lastUpdated: false,
      pagination: true,
      head: [
        { tag: "meta", attrs: { name: "ohg-repo", content: REPO_URL } },
        // Icons: the OHG monogram (public/favicon.svg is Starlight's favicon); sources and renderer in site/brand/.
        { tag: "link", attrs: { rel: "icon", href: base + "favicon.ico", sizes: "32x32" } },
        { tag: "link", attrs: { rel: "icon", type: "image/png", href: base + "favicon-96.png", sizes: "96x96" } },
        { tag: "link", attrs: { rel: "apple-touch-icon", href: base + "apple-touch-icon.png" } },
        { tag: "link", attrs: { rel: "manifest", href: base + "site.webmanifest" } },
        { tag: "meta", attrs: { name: "theme-color", content: "#faf9f5", media: "(prefers-color-scheme: light)" } },
        { tag: "meta", attrs: { name: "theme-color", content: "#111923", media: "(prefers-color-scheme: dark)" } },
        { tag: "script", attrs: { src: base + "ohg.js", defer: true } },
        // Pokémon images come from PokéAPI's sprite repository (W-050, W-052). Images are no-CORS requests: no crossorigin.
        { tag: "link", attrs: { rel: "preconnect", href: "https://raw.githubusercontent.com" } },
        ...(PREVIEW ? [{ tag: "meta", attrs: { name: "robots", content: "noindex, nofollow" } }] : []),
        ...(!PREVIEW && GOOGLE_VERIFICATION ? [{ tag: "meta", attrs: { name: "google-site-verification", content: GOOGLE_VERIFICATION } }] : []),
        ...(!PREVIEW && BING_VERIFICATION ? [{ tag: "meta", attrs: { name: "msvalidate.01", content: BING_VERIFICATION } }] : []),
      ],
      components: {
        MobileMenuToggle: "./src/components/MobileMenuToggle.astro",
        PageTitle: "./src/components/PageTitle.astro",
        SiteTitle: "./src/components/SiteTitle.astro",
        Hero: "./src/components/Hero.astro",
        Footer: "./src/components/Footer.astro",
        Header: "./src/components/GuideHeader.astro",
        Sidebar: "./src/components/Sidebar.astro",
        Banner: "./src/components/Banner.astro",
      },
      sidebar: [
        {
          label: "Comece por aqui",
          items: [
            { label: "Início", link: "/" },
            { label: "Aplicar patch", slug: "patch" },
            { label: "Perguntas frequentes", slug: "faq" },
            { label: "Histórico e colaboradores", link: "/changelog/" },
            { label: "Editor de save", link: "/save-editor/" },
            { label: "Como usar este guia", slug: "about" },
            { label: "Mecânicas e controles", slug: "mechanics" },
            { label: "Configurações de dificuldade", slug: "difficulty" },
            { label: "Códigos de câmera e widescreen", slug: "camera-codes" },
          ],
        },
        {
          label: "Guia de missões",
          items: [{ autogenerate: { directory: "guide" } }],
        },
        {
          label: "Referência",
          items: [
            { label: "Pokémon", link: "/pokemon/" },
            { label: "Montador de Equipe", link: "/team-builder/" },
            { label: "Calculadora de dano", link: "/damage-calc/" },
            { label: "Locais", link: "/locations/" },
            { label: "Encontros de calendário", slug: "calendar" },
            { label: "Itens", link: "/items/" },
            { label: "Golpes", link: "/moves/" },
            { label: "TMs e HMs", link: "/tms/" },
            { label: "Habilidades", link: "/abilities/" },
            { label: "Habilidades no mapa", slug: "overworld-abilities" },
            { label: "Mudanças de tipo", link: "/type-changes/" },
            { label: "Mudanças de atributos base", link: "/stat-changes/" },
            { label: "Árvores de Apricorn", slug: "apricorn-trees" },
            { label: "Treinadores", link: "/trainers/" },
            { label: "Tutores de golpes", link: "/tutors/" },
            { label: "Fontes de referência", link: "/reference-sources/" },
          ],
        },
        {
          label: "Ajude",
          items: [
            { label: "Reportar problema ou contribuir", slug: "contribute" },
          ],
        },
      ],
    }),
  ],
  devToolbar: {
    enabled: false,
  },
  vite: {
    // Keep /*! @license */ banners (the damage engine's MIT notice) in minified bundles.
    build: { rolldownOptions: { output: { comments: { legal: true } } } },
  },
});
