import { Redis } from "@upstash/redis";
import { sendNotification, setVapidDetails } from "web-push";
import { PUBLIC_KEY } from "../src/utils/publicKey.js";

const SITE = "https://taylor-tracker.vercel.app";
const MINUTE = 60 * 1000;
const ONE_WEEK = 7 * 24 * 60 * 60;

function describe(event) {
  const time = new Date(event.date).toLocaleTimeString("en-US", {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
  });
  return `${event.title} at ${time} ET`;
}

async function handler(req, res) {
  try {
    const response = await fetch(`${SITE}/api/news`);
    if (!response.ok) throw new Error("No news");
    const events = await response.json();

    const soon = events.filter((event) => {
      const wait = new Date(event.date) - Date.now();
      return wait > 0 && wait <= 61 * MINUTE;
    });
    if (soon.length === 0) return res.status(200).json({ alerts: 0 });

    const redis = Redis.fromEnv();
    const phones = Object.values((await redis.hgetall("phones")) ?? {});

    const fresh = [];
    for (const event of soon) {
      const label = `sent:${event.date}:${event.title}`;
      const isNew = await redis.set(label, "yes", { nx: true, ex: ONE_WEEK });
      if (isNew) fresh.push(event);
    }
    if (fresh.length === 0) return res.status(200).json({ alerts: 0 });

    setVapidDetails(SITE, PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);
    const message = fresh.map(describe).join("\n");
    let alerts = 0;

    for (const phone of phones) {
      try {
        await sendNotification(phone, message, { TTL: 3600, urgency: "high" });
        alerts += 1;
      } catch (error) {
        console.error("Alert failed", error.statusCode);
        if (error.statusCode === 404 || error.statusCode === 410) {
          await redis.hdel("phones", phone.endpoint);
        }
      }
    }

    res.status(200).json({ alerts });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not check the news" });
  }
}

export default handler;