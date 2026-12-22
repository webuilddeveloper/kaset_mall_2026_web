import { app } from "../context.js";

export function register() {
  app.newsItems = async function newsItems(path) {
    const key = path.split("=")[1];
    if (key && app.contentCache[path]) return app.contentCache[path];
    try {
      if (!app.latestNews) {
        const response = await fetch(
          "https://www.doae.go.th/wp-json/wp/v2/posts?categories=184&per_page=12&_embed=wp:featuredmedia",
          { signal: AbortSignal.timeout(12000) },
        );
        if (!response.ok) throw Error();
        const strip = (html) =>
          new DOMParser()
            .parseFromString(html.replace(/<[^>]*>/g, " "), "text/html")
            .body.textContent.trim();
        app.latestNews = (await response.json()).map((x) => ({
          id: x.id,
          title: strip(x.title.rendered),
          text: strip(x.content.rendered),
          image: x._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "",
          gallery: [...x.content.rendered.matchAll(/<img[^>]+src="(https:[^"]+)"/gi)].map(
            (m) => m[1],
          ),
        }));
      }
      return key ? app.latestNews.filter((x) => String(x.id) === key) : app.latestNews;
    } catch {
      return app.contentCache[path] || [];
    }
  };

  app.request = async function request(path, body) {
    const base = "https://gateway.we-builds.com/kaset-mall-api/";
    if (path.startsWith("feed")) return app.newsItems(path);
    const ai = path === "ai";
    try {
      const res = await fetch(base + (ai ? "AiWebChat" : "m/privilege/read"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(ai ? body : { limit: 999 }),
        signal: AbortSignal.timeout(ai ? 90000 : 10000),
      });
      if (!res.ok) throw Error();
      const json = await res.json(),
        data = json.data || json;
      if (ai) {
        if (!data.answer) throw Error();
        return data;
      }
      const list = json.objectData || data;
      if (!list.length) throw Error();
      return list.map((x) => ({
        title: x.title,
        image: /^https:/.test(x.imageUrl) ? x.imageUrl : "",
        text: (x.description || "").replace(/<[^>]*>/g, " "),
        code: x.code,
      }));
    } catch (err) {
      if (!ai) return app.contentCache.benefit;
      throw err;
    }
  };

  app.loadFeed = async function loadFeed(name) {
    const el = document.getElementById(name);
    try {
      const items = [
        ...(await app.request(
          name + (app.id && app.route === "news" ? "?id=" + encodeURIComponent(app.id) : ""),
        )),
      ];
      if (!items.length) throw Error();
      if (name === "benefit" && app.id && app.route === "benefits") {
        const selected = app.contentCache.benefit[Number(app.id)];
        if (selected) {
          items.splice(0, items.length, items.find((x) => x.title === selected.title) || selected);
        }
      }
      el.innerHTML = items
        .map((x) =>
          name === "feed" && (!app.id || app.route === "home")
            ? app.link(
                "news/" + x.id,
                (x.image ? '<img src="' + app.esc(x.image) + '" alt="">' : "") +
                  "<b>" +
                  app.esc(x.title) +
                  "</b>",
                "story",
              )
            : app.route === "home" && name === "benefit"
              ? app.link(
                  "benefits",
                  '<img src="' + app.esc(x.image) + '" alt=""><b>' + app.esc(x.title) + "</b>",
                  "story",
                )
              : '<article class="panel article"><h3>' +
                app.esc(x.title) +
                "</h3>" +
                (x.image ? '<img src="' + app.esc(x.image) + '">' : "") +
                '<p class="preserve-lines">' +
                app.esc(x.text) +
                "</p>" +
                (x.gallery || [])
                  .filter((g) => g !== x.image)
                  .map(
                    (g) =>
                      '<a target="_blank" rel="noopener" href="' +
                      app.esc(g) +
                      '"><img loading="lazy" src="' +
                      app.esc(g) +
                      '"></a>',
                  )
                  .join("") +
                (x.code ? app.btn("code", "คัดลอก " + app.esc(x.code), "soft", x.code) : "") +
                "</article>",
        )
        .slice(0, app.route === "home" ? 3 : 99)
        .join("");
    } catch {
      el.innerHTML = "โหลดข้อมูลไม่ได้ " + app.btn("retry", "ลองใหม่", "soft");
    }
  };
}

export function initializeLatestNews() {
  app.latestNews = undefined;
}
