import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  // 🔑 sua chave da OpenAI
  const apiKey = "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";

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "Você é o assistente da concessionária RetroSport Motors. Responda sobre preços, disponibilidade e categorias de carros de forma educada e profissional.",
          },
          { role: "user", content: message },
        ],
      }),
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Erro ao conectar com a OpenAI" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor IA rodando na porta ${PORT}`));
