import { Redis } from "@upstash/redis";
import { sendNotification, setVapidDetails } from "web-push";
import { PUBLIC_KEY } from "../src/utils/publicKey.js";

const MAX_PHONES = 20;

async function handler(req, res) {
  if (req.method !== "POST" || !req.body?.endpoint) {
    return res.status(400).json({ error: "No phone address" });
  }

  try {
    const redis = Redis.fromEnv();
    const phone = req.body;

    if ((await redis.hlen("phones")) >= MAX_PHONES) {
      return res.status(403).json({ error: "The list is full" });
    }

    setVapidDetails(
      "https://taylor-tracker.vercel.app",
      PUBLIC_KEY,
      process.env.VAPID_PRIVATE_KEY
    );

    await sendNotification(phone, "You're on the list!");
    await redis.hset("phones", { [phone.endpoint]: phone });

    res.status(200).json({ saved: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not save this phone" });
  }
}

export default handler;