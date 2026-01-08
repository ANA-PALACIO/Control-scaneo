const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const PRENDAS = "prendas.csv";
const SCANEO = "scaneo.csv";

// Buscar prenda
app.get("/buscar/:codigo", (req, res) => {
  const codigo = req.params.codigo;
  const data = fs.readFileSync(PRENDAS, "utf8").split("\n");

  const headers = data[0].split(",");
  const filas = data.slice(1);

  for (let fila of filas) {
    const valores = fila.split(",");
    if (valores[0] === codigo) {
      let obj = {};
      headers.forEach((h, i) => obj[h] = valores[i]);
      return res.json(obj);
    }
  }

  res.status(404).json({ error: "No encontrado" });
});

// Guardar en scaneo
app.post("/guardar", (req, res) => {
  const p = req.body;
  const linea = `\n${p.codigo},${p.nombre},${p.talla},${p.color},${p.precio},${new Date().toLocaleString()}`;
  fs.appendFileSync(SCANEO, linea);
  res.json({ ok: true });
});

app.listen(3000, () => {
  console.log("Servidor activo en http://localhost:3000");
});
