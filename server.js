const express = require("express");
const venom = require("venom-bot");

const app = express();
app.use(express.json());

// Inicia sessão Venom
venom.create().then((client) => {
  console.log("✅ Bot WhatsApp rodando...");

  // Rota para PHP chamar
  app.post("/send", async (req, res) => {
    const { numero, mensagem } = req.body;
    try {
      await client.sendText(numero + "@c.us", mensagem);
      res.json({ success: true, message: "Mensagem enviada!" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // Sobe servidor
  app.listen(3000, () => console.log("🚀 API rodando na porta 3000"));
});
