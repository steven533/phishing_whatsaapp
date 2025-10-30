const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

// Quand on reçoit un numéro
app.post("/save-phone", (req, res) => {
  const { phone } = req.body;
  console.log("📱 Numéro reçu:", phone);
  fs.appendFileSync("donnees.txt", `Numéro: ${phone}\n`);
  res.send("OK");
});

// Quand on reçoit un code
app.post("/save-code", (req, res) => {
  const { phone, code } = req.body;
  console.log("🔐 Code reçu:", code, "pour:", phone);
  fs.appendFileSync("donnees.txt", `Code: ${code} (pour ${phone})\n`);
  res.send("OK");
});

app.listen(3000, () =>
  console.log("✅ Serveur prêt sur http://localhost:3000")
);
