function calcularMezcla() {
    const volumen = parseFloat(document.getElementById("volumen").value);
    const tipo = document.getElementById("tipo").value;
  
    if (!volumen) {
      alert("Ingresa el volumen");
      return;
    }
  
    let cemento = 0;
    let arena = 0;
    let piedra = 0;
  
    if (tipo === "tarrajeo") {
      const total = 6;
      cemento = volumen / total;
      arena = volumen * 5 / total;
    }
  
    if (tipo === "ladrillo") {
      const total = 5;
      cemento = volumen / total;
      arena = volumen * 4 / total;
    }
  
    if (tipo === "concreto") {
      const total = 6;
      cemento = volumen / total;
      arena = volumen * 2 / total;
      piedra = volumen * 3 / total;
    }
  
    document.getElementById("resultado").innerHTML = `
      <h3>Resultado</h3>
      <p>Cemento: ${cemento.toFixed(3)} m³</p>
      <p>Arena: ${arena.toFixed(3)} m³</p>
      ${piedra ? `<p>Piedra: ${piedra.toFixed(3)} m³</p>` : ""}
    `;
  }
  