function calcularLadrillo() {

    const largo = parseFloat(document.getElementById("largo").value);
    const alto = parseFloat(document.getElementById("alto").value);
    const espesorCm = parseFloat(document.getElementById("espesor").value);
  
    if (isNaN(largo) || isNaN(alto) || isNaN(espesorCm)) {
      alert("Completa todos los campos correctamente");
      return;
    }
  
    // Conversión de cm a m
    const espesor = espesorCm / 100;
  
    // Área y volumen
    const area = largo * alto;          // m²
    const volumen = area * espesor;     // m³
  
    // Ladrillos (King Kong promedio)
    const ladrillosPorM2 = 38;
    const cantidadLadrillos = area * ladrillosPorM2;
  
    // Mortero 1:4
    const totalPartes = 5;
    const cemento = volumen / totalPartes;
    const arena = volumen * 4 / totalPartes;
  
    // Conversión a bolsas (42.5 kg ≈ 0.035 m³)
    const bolsasCemento = cemento / 0.035;
  
    // Agua aproximada
    const agua = cemento * 160;
  
    document.getElementById("resultado").innerHTML = `
      <h3>Resultados</h3>
  
      <p><strong>Área del muro:</strong> ${area.toFixed(2)} m²</p>
      <p><strong>Volumen de mortero:</strong> ${volumen.toFixed(3)} m³</p>
  
      <h4>Ladrillos</h4>
      <p>Cantidad de ladrillos: ${Math.ceil(cantidadLadrillos)} unidades</p>
  
      <h4>Materiales de mortero</h4>
      <p>Cemento: ${cemento.toFixed(3)} m³</p>
      <p>Bolsas de cemento: ${Math.ceil(bolsasCemento)} bolsas</p>
      <p>Arena: ${arena.toFixed(3)} m³</p>
      <p>Agua aproximada: ${agua.toFixed(0)} litros</p>
    `;
  }
  