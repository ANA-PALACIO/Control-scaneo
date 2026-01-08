let prenda = null;

Quagga.init({
  inputStream: { type: "LiveStream", target: "#scanner" },
  decoder: { readers: ["code_128_reader"] }
}, () => Quagga.start());

Quagga.onDetected(async data => {
  const codigo = data.codeResult.code;
  const res = await fetch(`/buscar/${codigo}`);

  if (!res.ok) {
    alert("No existe");
    return;
  }

  prenda = await res.json();

  document.getElementById("info").innerHTML = `
    <p>${prenda.nombre}</p>
    <p>${prenda.talla}</p>
    <p>${prenda.color}</p>
    <p>${prenda.precio}</p>
  `;

  Quagga.stop();
});

function guardar() {
  fetch("/guardar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(prenda)
  })
  .then(() => alert("Guardado en SCANEO"));
}

function cancelar() {
  prenda = null;
  document.getElementById("info").innerHTML = "";
  Quagga.start();
}
