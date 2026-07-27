function crearDashboard() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let hojaDashboard = libro.getSheetByName("Dashboard");

  if (hojaDashboard) {
    SpreadsheetApp.getUi().alert("La hoja Dashboard ya existe.");
    return;
  }

  hojaDashboard = libro.insertSheet("Dashboard");

  // título
  hojaDashboard.getRange("A1:E1").merge();
  hojaDashboard.getRange("A1").setValue("DASHBOARD DE SOLICITUDES")
    .setFontWeight("bold").setFontSize(14)
    .setBackground("#4a86e8").setFontColor("white")
    .setHorizontalAlignment("center");

  // resumen general
  hojaDashboard.getRange("A3:B3").merge();
  hojaDashboard.getRange("A3").setValue("RESUMEN GENERAL").setFontWeight("bold").setBackground("#d9e2f3");

  hojaDashboard.getRange("A4").setValue("Total de solicitudes");
  hojaDashboard.getRange("A5").setValue("Pendientes");
  hojaDashboard.getRange("A6").setValue("En proceso");
  hojaDashboard.getRange("A7").setValue("Completada");
  hojaDashboard.getRange("A8").setValue("Rechazada");

  hojaDashboard.getRange("B4").setFormula("=COUNTA('respuestasFormulario'!B2:B)");
  hojaDashboard.getRange("B5").setFormula('=COUNTIF(\'respuestasFormulario\'!H2:H, "Pendiente")');
  hojaDashboard.getRange("B6").setFormula('=COUNTIF(\'respuestasFormulario\'!H2:H, "En proceso")');
  hojaDashboard.getRange("B7").setFormula('=COUNTIF(\'respuestasFormulario\'!H2:H, "Completada")');
  hojaDashboard.getRange("B8").setFormula('=COUNTIF(\'respuestasFormulario\'!H2:H, "Rechazada")');

  // categoría
  hojaDashboard.getRange("A10").setValue("POR CATEGORÍA").setFontWeight("bold").setBackground("#d9e2f3");
  hojaDashboard.getRange("D10").setValue("POR PRIORIDAD").setFontWeight("bold").setBackground("#d9e2f3");

  hojaDashboard.getRange("A11").setValue("IT");
  hojaDashboard.getRange("A12").setValue("Compras");
  hojaDashboard.getRange("A13").setValue("RRHH");
  hojaDashboard.getRange("A14").setValue("Sin clasificar");

  hojaDashboard.getRange("B11").setFormula('=COUNTIF(\'respuestasFormulario\'!I2:I, "IT")');
  hojaDashboard.getRange("B12").setFormula('=COUNTIF(\'respuestasFormulario\'!I2:I, "Compras")');
  hojaDashboard.getRange("B13").setFormula('=COUNTIF(\'respuestasFormulario\'!I2:I, "RRHH")');
  hojaDashboard.getRange("B14").setFormula('=COUNTIF(\'respuestasFormulario\'!I2:I, "Sin clasificar")');

  // prioridad
  hojaDashboard.getRange("D11").setValue("Alta");
  hojaDashboard.getRange("D12").setValue("Media");
  hojaDashboard.getRange("D13").setValue("Baja");
  hojaDashboard.getRange("D14").setValue("N/A");

  hojaDashboard.getRange("E11").setFormula('=COUNTIF(\'respuestasFormulario\'!J2:J, "Alta")');
  hojaDashboard.getRange("E12").setFormula('=COUNTIF(\'respuestasFormulario\'!J2:J, "Media")');
  hojaDashboard.getRange("E13").setFormula('=COUNTIF(\'respuestasFormulario\'!J2:J, "Baja")');
  hojaDashboard.getRange("E14").setFormula('=COUNTIF(\'respuestasFormulario\'!J2:J, "N/A")');

  hojaDashboard.setColumnWidth(1, 160);
  hojaDashboard.setColumnWidth(4, 100);

  SpreadsheetApp.getUi().alert("Dashboard creado correctamente");
}