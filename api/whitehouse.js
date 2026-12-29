const ADDRESS = "https://www.whitehouse.gov/presidential-actions/feed/";
const TEN_MINUTES = 10 * 60 * 1000;

let saved = null;
let savedAt = 0;

function getTag(item, tag) {
  const text = item.split(`<${tag}>`)[1]?.split(`</${tag}>`)[0] ?? "";
  return text
    .replace(/&#(\d+);/g, (match, number) => String.fromCodePoint(number))
    .replaceAll("&amp;", "&")
    .trim();
}

async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");

  try {
    if (!saved || Date.now() - savedAt > TEN_MINUTES) {
      const response = await fetch(ADDRESS);
      if (!response.ok) throw new Error(`White House answered ${response.status}`);

      const feed = await response.text();
      const items = feed.split("<item>").slice(1, 4);
      saved = items.map((item) => ({
        title: getTag(item, "title"),
        link: getTag(item, "link"),
        date: getTag(item, "pubDate"),
      }));
      savedAt = Date.now();
    }

    res.setHeader("Cache-Control", "s-maxage=600");
    res.end(JSON.stringify(saved));
  } catch (error) {
    console.error(error);
    res.statusCode = 502;
    res.end(JSON.stringify({ error: "Could not get the headlines" }));
  }
}

export default handler;