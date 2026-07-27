function onOpen() {
  try {
    // creación del menú personalizado al abrir la hoja
    const ui = SpreadsheetApp.getUi();
    ui.createMenu("Gestión de solicitudes")
      .addItem("Actualizar estado", "abrirSidebarEstado")
      .addItem("Enviar notificación", "enviarNotificacionManual")
      .addItem("Generar reporte", "generarReporte")
      .addItem("Crear dashboard", "crearDashboard")
      .addToUi();
  } catch(error) {
    Logger.log(error);
  }
}
