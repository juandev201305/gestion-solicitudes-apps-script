function onFormSubmit(e) {
  try {
    // referencia a hoja y fila del evento
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("respuestasFormulario");
    const row = e.range.getRow();

    // datos generados para la solicitud
    const id = obtenerSiguienteId(sheet);
    const fechaProceso = new Date();
    const estado = "Pendiente";

    const tipo = sheet.getRange(row, 5).getValue();
    const datosClasificacion = clasificarSolicitud(tipo);

    // persistencia de resultados en la fila correspondiente
    sheet.getRange(row, 2).setValue(id);
    sheet.getRange(row, 7).setValue(fechaProceso);
    sheet.getRange(row, 8).setValue(estado);
    sheet.getRange(row, 9).setValue(datosClasificacion.categoria);
    sheet.getRange(row, 10).setValue(datosClasificacion.prioridad);

    // datos del solicitante para el correo de confirmación
    const nombre = sheet.getRange(row, 3).getValue();
    const correo = sheet.getRange(row, 4).getValue();
    const descripcion = sheet.getRange(row, 6).getValue();

    enviarCorreoSolicitud({nombre, correo, tipo, estado, descripcion});

  } catch(error) {
    Logger.log(error);
  }
}