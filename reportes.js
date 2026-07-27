function generarReporte() {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("respuestasFormulario");
    const datos = sheet.getDataRange().getValues();

    // contadores iniciales
    let total = 0;
    const porEstado = {};
    const porCategoria = {};

    // recorrido de filas de datos
    for(let i = 1;i < datos.length; i++){
      const id = datos[i][2];
      if(id === "") continue;

      total++;

      const estado = datos[i][7] || "Sin estado";
      const categoria = datos[i][8] || "Sin categoria";

      porEstado[estado] = (porEstado[estado] || 0) + 1;
      porCategoria[categoria] = (porCategoria[categoria] || 0) +1;
    }

    // armado del texto del reporte
    let texto = "Total solicitudes: " + total + "\n";
    texto += "Por estado: \n";
    for(const clave in porEstado){
       texto += "- " + clave + ": " + porEstado[clave] + "\n";
    }
    texto += "\nPor categoría:\n";
    for (const clave in porCategoria) {
      texto += "- " + clave + ": " + porCategoria[clave] + "\n";
    }

    SpreadsheetApp.getUi().alert("Reporte de solicitudes", texto, SpreadsheetApp.getUi().ButtonSet.OK);
  } catch(error) {
    Logger.log(error);
  }
}