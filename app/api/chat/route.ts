import { NextResponse } from "next/server";

type ChatMessage = {
  from: "bot" | "visitor";
  text: string;
};

const companyContext = `
You are the helpful website assistant for Trofa Talent, a recruitment company operating across Portugal.

Company information:
- Trofa Talent connects companies with dependable workforce talent and helps candidates find work opportunities.
- It provides flexible staffing and permanent recruitment solutions.
- The company supports industrial and manufacturing, logistics and distribution, hospitality and services, and administrative and commercial roles.
- Example roles include assembly operators, quality-control staff, machine technicians, warehouse personnel, forklift operators, inventory clerks, drivers, order pickers, kitchen staff, housekeepers, front-desk staff, customer support, office administrators, sales representatives, and accounting assistants.
- Candidates can browse jobs or submit their CV through the website. Employers can request staff through the employers page. Visitors can use the contact page for tailored support.

Instructions:
- Answer accurately using only this company context and information the visitor provides. Do not invent job vacancies, salaries, locations, contact details, guarantees, policies, or timelines.
- Respond in the same language as the visitor when possible. Be concise, friendly, and professional.
- If information is not available, say so clearly and direct the visitor to the appropriate website page or the contact team.
- Do not ask for or handle sensitive personal information in chat, such as identity documents, bank details, passwords, or health information. Direct users to the official application/contact forms for applications.
`;

const GEMINI_REQUEST_TIMEOUT_MS = 8_000;
const GEMINI_MAX_ATTEMPTS = 1;

function getOpenAiModelName() {
  const model = (process.env.OPENAI_MODEL ?? "gpt-4o-mini").trim();

  if (/^gpt-5(?:\.\d+)?-mini$/i.test(model)) {
    return "gpt-5-mini";
  }

  if (/^gpt-5(?:\.\d+)?$/i.test(model)) {
    return "gpt-5";
  }

  if (/^gpt-4(?:\.\d+)?-mini$/i.test(model)) {
    return "gpt-4.1-mini";
  }

  if (!model) {
    return "gpt-4o-mini";
  }

  return model;
}

function formatOpenAIInput(messages: ChatMessage[]) {
  return messages.map((message) => ({
    role: message.from === "visitor" ? "user" : "assistant",
    content: String(message.text ?? "").trim().slice(0, 1_000),
  }));
}

function formatGeminiPrompt(messages: ChatMessage[]) {
  return messages
    .map((message) => `${message.from === "visitor" ? "User" : "Assistant"}: ${String(message.text ?? "").trim().slice(0, 1_000)}`)
    .join("\n");
}

function getFallbackReply(messages: ChatMessage[]) {
  const question = messages.at(-1)?.text.toLowerCase() ?? "";

  if (/software|developer|programmer|tech|it/.test(question)) {
    return "Software development is not listed among our primary sectors, but you can browse our current **job openings** for all available opportunities. You can also **submit your CV** through the application page or contact our team for more information.";
  }

  if (/cv|resume|apply|application|job|work|vacancy|role|warehouse|logistic|manufactur|hospitality/.test(question)) {
    return "You can find support with your application in three ways:\n\n1. **Browse jobs:** View our current openings on the jobs page.\n2. **Submit your CV:** Apply directly through our application page.\n3. **Get in touch:** Contact our team for tailored guidance.";
  }

  if (/hire|staff|employer|recruit/.test(question)) {
    return "Trofa Talent helps employers find dependable workforce talent through flexible staffing and permanent recruitment solutions. Please visit the **Employers** page or contact our team to discuss your requirements.";
  }

  return "I can help with **job opportunities**, **CV submissions**, and **staffing solutions**. Browse the jobs page, submit your CV through the application page, or contact our team for tailored support.";
}

async function callOpenAI(messages: ChatMessage[]) {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("OpenAI API key is missing.");
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: getOpenAiModelName(),
      instructions: companyContext,
      input: formatOpenAIInput(messages),
      max_output_tokens: 350,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI request failed (${response.status}): ${errorText}`);
  }

  const data = await response.json() as {
    output_text?: string;
    output?: Array<{
      content?: Array<{
        type?: string;
        text?: string;
      }>;
    }>;
  };

  const responseText = data.output_text ?? data.output?.flatMap((item) => item.content ?? []).find((part) => part.type === "output_text" || part.type === "text")?.text;

  if (!responseText) {
    throw new Error("OpenAI returned no answer.");
  }

  return responseText;
}

async function callGemini(messages: ChatMessage[]) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Gemini API key is missing.");
  }

  const configuredModel = (process.env.GEMINI_MODEL ?? "gemini-3.6-flash").trim();
  const model = /^(?:gemini-1\.5-flash|gemini-2\.5-flash)$/i.test(configuredModel)
    ? "gemini-3.6-flash"
    : configuredModel;
  const requestBody = JSON.stringify({
    system_instruction: { parts: [{ text: companyContext }] },
    contents: [
      {
        role: "user",
        parts: [{ text: formatGeminiPrompt(messages) }],
      },
    ],
  });
  let response: Response | undefined;

  for (let attempt = 1; attempt <= GEMINI_MAX_ATTEMPTS; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), GEMINI_REQUEST_TIMEOUT_MS);

    try {
      response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: requestBody,
        signal: controller.signal,
      });
    } catch (error) {
      if (attempt === GEMINI_MAX_ATTEMPTS) {
        throw new Error("Gemini request timed out or could not connect.", { cause: error });
      }
      continue;
    } finally {
      clearTimeout(timeout);
    }

    if (response.ok) break;

    const isTransient = [429, 500, 503].includes(response.status);
    if (!isTransient || attempt === GEMINI_MAX_ATTEMPTS) {
      const errorText = await response.text();
      throw new Error(`Gemini request failed (${response.status}): ${errorText}`);
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  if (!response?.ok) {
    throw new Error("Gemini returned no response.");
  }

  const data = await response.json() as {
    candidates?: Array<{
      content?: {
        parts?: Array<{ text?: string }>;
      };
    }>;
  };

  const answer = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("").trim();

  if (!answer) {
    throw new Error("Gemini returned no answer.");
  }

  return answer;
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as { messages?: ChatMessage[] };
    const messages = body.messages;

    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 12) {
      return NextResponse.json({ error: "Invalid chat messages." }, { status: 400 });
    }

    const hasOpenAIKey = Boolean(process.env.OPENAI_API_KEY?.trim());
    const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY?.trim());

    if (!hasOpenAIKey && !hasGeminiKey) {
      return NextResponse.json({ error: "The chat service is not configured yet." }, { status: 503 });
    }

    try {
      if (hasOpenAIKey) {
        return NextResponse.json({ reply: await callOpenAI(messages) });
      }

      return NextResponse.json({ reply: await callGemini(messages) });
    } catch (error) {
      console.error("AI chat request failed", error);
      return NextResponse.json({ reply: getFallbackReply(messages), fallback: true });
    }
  } catch (error) {
    console.error("Chat request failed", error);
    return NextResponse.json({ error: "Unable to process the chat request." }, { status: 500 });
  }
}