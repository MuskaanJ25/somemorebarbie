import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { slack } from "./pipedream.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/slack/messages", async (req, res) => {
  try {
    const requestedLimit = Number.parseInt(req.query.limit, 10);
    const limit = Number.isFinite(requestedLimit) ? Math.max(1, Math.min(requestedLimit, 20)) : 10;
    const authedUserId = await slack.getAuthedUserId();
    if (!authedUserId) {
      return res.status(500).json({ error: "Unable to identify Slack user for this connection." });
    }

    const channels = (await slack.getChannels(20))
      .filter((channel) => channel?.is_member && !channel?.is_archived)
      .slice(0, 10);

    const channelHistories = await Promise.all(
      channels.map(async (channel) => {
        try {
          const messages = await slack.getMessages(channel.id, 40);
          return messages.map((message) => ({
            ...message,
            channelId: channel.id,
            channelName: channel.name || "unknown",
          }));
        } catch (error) {
          console.error(`Slack history fetch failed for ${channel?.id}:`, error.message);
          return [];
        }
      })
    );

    const messages = channelHistories
      .flat()
      .filter((message) => message?.user === authedUserId && !message?.subtype && message?.text?.trim())
      .sort((a, b) => Number.parseFloat(b.ts || "0") - Number.parseFloat(a.ts || "0"))
      .slice(0, limit)
      .map((message) => ({
        id: `${message.channelId}-${message.ts}`,
        text: message.text,
        channelId: message.channelId,
        channelName: message.channelName,
        ts: message.ts,
        createdAt: new Date(Number.parseFloat(message.ts || "0") * 1000).toISOString(),
      }));

    res.json({
      userId: authedUserId,
      count: messages.length,
      messages,
    });
  } catch (error) {
    console.error("Slack messages endpoint failed:", error.response?.data || error.message);
    res.status(500).json({ error: "Could not load Slack messages right now." });
  }
});

app.post("/api/__via/telemetry", (req, res) => {
  const logDir = "/var/log/via";
  fs.mkdirSync(logDir, { recursive: true });
  const events = Array.isArray(req.body) ? req.body : [req.body];
  for (const event of events) {
    const line = JSON.stringify(event) + "\n";
    fs.appendFileSync(path.join(logDir, "telemetry.jsonl"), line);
    if (event.type === "error" || (event.type === "console" && event.level === "error")) {
      fs.appendFileSync(path.join(logDir, "errors.jsonl"), line);
    }
  }
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Express listening on :${PORT}`));
