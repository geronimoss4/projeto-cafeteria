const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

APP.use(express.static('public'));

app.get('/', (req, res) => {
  res.json({
    empresa: process.env.EMPRESA || "cafeteria central",
    cidade: "brasilia",
  });
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
  console.log(`empresa: ${process.env.EMPRESA }`);
});