const express = require("express");
const fetch = require("node-fetch");
const app = express();

app.get("/payments", async (req, res) => {
  const data = await fetch("http://external-payment-api/external-payment").then(r => r.json());
  res.json(data);
});

app.listen(7003);
