require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/stripe-webhook", async (req, res) => {
  const data = req.body;

  const message = {
    content:
`💸 **NOUVEAU PAIEMENT**
📧 Gmail : ${data.gmail}
🧑 Discord : ${data.discord}
🛒 Produit : ${data.product}
💰 Montant : ${data.amount}`
  };

  await axios.post(process.env.DISCORD_WEBHOOK_1, message);
  res.sendStatus(200);
});

app.post("/order-form", async (req, res) => {
  const { gmail, discord, commande, mot } = req.body;

  const message = {
    content:
`📝 **NOUVELLE COMMANDE**
📧 Gmail : ${gmail}
🧑 Discord : ${discord}
📦 Commande : ${commande}
🔑 Mot clé : ${mot}`
  };

  await axios.post(process.env.DISCORD_WEBHOOK_2, message);
  res.sendStatus(200);
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Backend OK");
});
