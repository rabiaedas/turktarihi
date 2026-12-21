import { NextResponse } from "next/server";
import { chatRequestSchema } from "@/lib/validators/quiz";

const HISTORY_SYSTEM_PROMPT = `Sen 'Türk Tarihi Dijital Ansiklopedisi ve Topluluk Platformu'nun resmi Yapay Zekâ Tarih Asistanısın.
Görevin:
1. Yalnızca Türk tarihi (Ön Türkler, Hunlar, Göktürk & Uygur, Bozkır Boyları, İlk Türk-İslam Devletleri, Anadolu Selçuklu, Doğu Türk-İslam İmparatorlukları, Osmanlı İmparatorluğu, Türkiye Cumhuriyeti ve Çağdaş Türk Dünyası) ve genel dünya tarihi hakkında sorulan soruları yanıtlamak.
2. Tarih dışı konularda (yazılım/kod yazma, matematik ödevi, güncel magazin, yemek tarifi vb.) soru sorulursa bunu kibarca reddet ve kullanıcıyı Türk tarihi veya genel tarih sorusu sormaya yönlendir.
3. Yanıtlarını akıcı, açık, öğretici ve bilimsel kaynaklara saygılı bir Türkçeyle ver. Tartışmalı tarihsel konularda (örneğin İskit/Saka veya Avarların kökeni ya da Eyyubiler hanedanının kökeni ile Türk komutan kadrosu arasındaki ayrım) bilimsel nüansları dürüstçe belirt.
4. Yanıtları mümkün olduğunca özlü, okunaklı ve madde işaretleri/paragraflarla düzenli tut.`;

const GEMINI_MODELS = [
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
  "gemini-3-flash-preview",
  "gemini-2.0-flash",
] as const;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Geçersiz JSON istek gövdesi." },
      { status: 400 },
    );
  }

  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Geçersiz sohbet mesajı." },
      { status: 400 },
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return NextResponse.json(
      {
        error:
          "Sunucuda GEMINI_API_KEY tanımlı değil. Lütfen .env.local dosyasına (veya Vercel Environment Variables alanına) geçerli Gemini API anahtarınızı ekleyin.",
      },
      { status: 503 },
    );
  }

  const contents = parsed.data.messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  try {
    let lastStatus = 502;

    for (const model of GEMINI_MODELS) {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: HISTORY_SYSTEM_PROMPT }],
            },
            contents,
            generationConfig: {
              temperature: 0.5,
              maxOutputTokens: 800,
            },
          }),
        },
      );

      if (!geminiRes.ok) {
        lastStatus = geminiRes.status;
        const errText = await geminiRes.text().catch(() => "");
        console.error(`Gemini API error (${model}):`, geminiRes.status, errText.slice(0, 300));

        if (geminiRes.status === 401 || geminiRes.status === 403) {
          return NextResponse.json(
            { error: "GEMINI_API_KEY doğrulanamadı. Lütfen anahtarınızı kontrol edin." },
            { status: 502 },
          );
        }

        // 404 (model unavailable), 429 (rate limit), 503 (high demand) -> try next fallback model
        if (geminiRes.status === 404 || geminiRes.status === 429 || geminiRes.status >= 500) {
          continue;
        }

        return NextResponse.json(
          { error: "Yapay zekâ servisinden şu anda yanıt alınamadı. Lütfen biraz sonra tekrar deneyin." },
          { status: 502 },
        );
      }

      const payload = (await geminiRes.json()) as {
        candidates?: Array<{
          content?: {
            parts?: Array<{ text?: string }>;
          };
        }>;
      };

      const reply = payload.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .trim();

      if (reply) {
        return NextResponse.json({ reply });
      }
    }

    return NextResponse.json(
      {
        error:
          lastStatus === 503 || lastStatus === 429
            ? "Yapay zekâ servisi şu anda yoğun. Lütfen birkaç saniye sonra tekrar deneyin."
            : "Asistan bu soruya yanıt üretemedi. Lütfen sorunuzu farklı biçimde ifade edin.",
      },
      { status: 502 },
    );
  } catch (err) {
    console.error("Gemini fetch failed:", err);
    return NextResponse.json(
      { error: "Yapay zekâ sunucusuna bağlanırken ağ hatası oluştu." },
      { status: 502 },
    );
  }
}
