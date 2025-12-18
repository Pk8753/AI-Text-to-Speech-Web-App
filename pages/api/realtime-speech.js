import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { text, voice, instructions } = req.body;

    try {
      const response = await client.audio.speech.create({
        model: "gpt-4o-mini-tts",
        voice,
        input: text,
        instructions,
        response_format: "mp3",
      });

      const buffer = Buffer.from(await response.arrayBuffer());
      res.setHeader("Content-Type", "audio/mpeg");
      res.send(buffer);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
