import * as cheerio from "cheerio";
import { fetchHtml } from "../http";
import { absoluteUrl, parseTime } from "../text";
import type { CinemaAdapter, ScrapedSession } from "../types";

const URL = "https://cinelt3.com.br/sessoes";

/**
 * Cine LT3. A página /sessoes lista um bloco `.lt3-session` por filme e dia (`data-day` em ISO): pôster, título
 * com link para a página do filme e um link `.lt3-time` por horário. A compra é pelo WhatsApp do cinema, então o
 * link útil é a página do filme no próprio site (nível "film").
 */
export const lt3Adapter: CinemaAdapter = {
  id: "lt3",
  cinemaIds: ["lt3"],

  async scrape() {
    const $ = cheerio.load(await fetchHtml(URL));
    const out: ScrapedSession[] = [];
    const seen = new Set<string>();

    // Um bloco por filme e dia (`data-day` já em ISO), com um link `.lt3-time` por horário.
    $(".lt3-session").each((_, el) => {
      const item = $(el);
      const title = item.find(".lt3-h3 a, h3 a").first().text().replace(/\s+/g, " ").trim();
      const day = item.attr("data-day")?.trim() ?? "";
      if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return;

      const filmUrl = absoluteUrl(item.find(".lt3-h3 a, h3 a").first().attr("href"), URL) ?? null;
      const posterUrl = absoluteUrl(item.find("img").first().attr("src"), URL);

      item.find("a.lt3-time").each((__, a) => {
        const time = parseTime($(a).text().replace(/\s+/g, " ").trim());
        if (!time) return;
        const key = `${title}|${day}|${time}`;
        if (seen.has(key)) return;
        seen.add(key);

        out.push({
          cinemaId: "lt3",
          title,
          day,
          time,
          room: null,
          ticketUrl: filmUrl,
          linkLevel: filmUrl ? "film" : "cinema",
          film: { posterUrl },
        });
      });
    });

    return out;
  },
};
