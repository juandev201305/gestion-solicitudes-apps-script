function enviarNotificacionManual() {
  try {
    // fila activa donde el usuario hizo click
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("respuestasFormulario");
    const row = sheet.getActiveCell().getRow();

    // evita procesar el encabezado
    if (row === 1) {
      SpreadsheetApp.getUi().alert("Selecciona una fila de datos, no el encabezado.");
      return;
    }

    // valida que la fila ya haya sido procesada antes de notificar
    const id = sheet.getRange(row, 2).getValue();
    if (id === "") {
      SpreadsheetApp.getUi().alert("Esta solicitud aún no ha sido procesada");
      return;
    }

    // datos del solicitante y estado actual
    const nombre = sheet.getRange(row, 3).getValue();
    const correo = sheet.getRange(row, 4).getValue();
    const estado = sheet.getRange(row, 8).getValue();
    const descripcion = sheet.getRange(row, 6).getValue();
    const tipo = sheet.getRange(row, 5).getValue();

    enviarCorreoSolicitud({nombre, correo, tipo, estado, descripcion});

    SpreadsheetApp.getUi().alert("Notificación enviada a: " + correo);
  } catch(error) {
    Logger.log(error);
  }
}
