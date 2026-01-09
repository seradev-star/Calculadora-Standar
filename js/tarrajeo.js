function calcularTarrajeo() {

    const largo = parseFloat(document.getElementById("largo").value);
    const alto = parseFloat(document.getElementById("alto").value);
    const espesorCm = parseFloat(document.getElementById("espesor").value);
  
    if (!largo || !alto || !espesorCm) {
      alert("Completa todos los campos");
      return;
    }
  
    // Conversión
    const espesor = espesorCm / 100;
  
    // Cálculos base
    const area = largo * alto;              // m²
    const volumen = area * espesor;         // m³
  
    // Dosificación tarrajeo 1:5
    const totalPartes = 6;
    const cemento = volumen / totalPartes;          // m³
    const arena = volumen * 5 / totalPartes;        // m³
  
    // Conversión a bolsas
    const bolsasCemento = cemento / 0.035;
  
    // Agua aproximada (170 L por m³ de cemento)
    const agua = cemento * 170;
  
    document.getElementById("resultado").innerHTML = `
      <h3>Resultados</h3>
  
      <p><strong>Área:</strong> ${area.toFixed(2)} m²</p>
      <p><strong>Volumen:</strong> ${volumen.toFixed(3)} m³</p>
  
      <h4>Materiales necesarios</h4>
      <p>Cemento: ${cemento.toFixed(3)} m³</p>
      <p>Bolsas de cemento (42.5 kg): ${Math.ceil(bolsasCemento)} bolsas</p>
      <p>Arena: ${arena.toFixed(3)} m³</p>
      <p>Agua aproximada: ${agua.toFixed(0)} litros</p>
    `;
  }
  