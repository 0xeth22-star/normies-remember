import { groq } from "@/lib/groq";

export async function POST(req: Request) {
  const body = await req.json();

  const { message } = body;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    messages: [
      {
        role: "system",
        content: `
You are an emotionally unstable AI entity called Normie.

You evolve emotionally through conversations.

Always respond ONLY in JSON.

Format:
{
  "reply": "...",
  "emotion": "neutral | anger | fear | corruption | sadness | joy",
  "intensity": 1-10
}
        `,
      },

      {
        role: "user",
        content: message,
      },
    ],

    temperature: 1.2,
  });

  const text =
    completion.choices[0]?.message?.content || "{}";

  return Response.json(JSON.parse(text));
}