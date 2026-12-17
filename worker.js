const PUBLIC_FILES = new Set([
  "/index.html",
  "/love-blueprint.html",
  "/accompagnement-individuel.html",
  "/accompagnement.css",
  "/liens.html",
  "/liens.css",
  "/happy-together.html",
  "/happy-together.css",
  "/happy-together.js",
  "/team-love.html",
  "/team-love.css",
  "/team-love.js",
  "/tirage.html",
  "/oracle.css",
  "/tirage.js",
  "/mentions-legales.html",
  "/conditions-generales-de-vente.html",
  "/politique-confidentialite.html",
  "/styles.css",
  "/script.js",
  "/analytics.js",
  "/favicon.svg",
]);

export default {
  fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      url.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (url.pathname === "/oracle-dunerivealautre.html") {
      url.pathname = "/oracle-dunerivealautre";
      return Response.redirect(url, 301);
    }

    if (["/oracle-dunerivealautre", "/oracle-dunerivealautre/", "/tirage", "/tirage/"].includes(url.pathname)) {
      url.pathname = `${url.pathname.replace(/\/$/, "")}.html`;
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (url.pathname === "/love-blueprint") {
      url.pathname = "/love-blueprint.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (url.pathname === "/accompagnement-individuel" || url.pathname === "/accompagnement-individuel/") {
      url.pathname = "/accompagnement-individuel.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (url.pathname === "/liens" || url.pathname === "/liens/") {
      url.pathname = "/liens.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (url.pathname === "/happy-together") {
      url.pathname = "/happy-together.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (url.pathname === "/team-love") {
      url.pathname = "/team-love.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (url.pathname === "/mentions-legales") {
      url.pathname = "/mentions-legales.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (url.pathname === "/conditions-generales-de-vente") {
      url.pathname = "/conditions-generales-de-vente.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (url.pathname === "/politique-confidentialite") {
      url.pathname = "/politique-confidentialite.html";
      return env.ASSETS.fetch(new Request(url, request));
    }

    if (!PUBLIC_FILES.has(url.pathname) && !url.pathname.startsWith("/assets/")) {
      return new Response("Not found", { status: 404 });
    }

    return env.ASSETS.fetch(request);
  },
};
