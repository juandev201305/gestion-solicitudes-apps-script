function abrirSidebarEstado() {
  // renderizado del sidebar HTML
  const html = HtmlService.createHtmlOutputFromFile("sidebarEstado").setTitle("Actualizar Estado");
  SpreadsheetApp.getUi().showSidebar(html);
}

function actualizarEstadoSolicitud(id, nuevo_estado) {
  try {
    // carga completa de datos
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("respuestasFormulario");
    const datos = sheet.getDataRange().getValues();

    // busqueda del ID y actualización del estado si hay coincidencia
    let solicitudEncontrada = false;
    let filaEncontrada = 0;
    for(let i = 1; i < datos.length; i++) {
      const idFila = datos[i][1];
      if(idFila == id) {
        sheet.getRange(i+1, 8).setValue(nuevo_estado);
        solicitudEncontrada = true;
        filaEncontrada = i;
        break;
      }
    }

    if (!solicitudEncontrada) {
      return "No se encontró la solicitud con ID " + id;
    }
    // datos de la solicitud para notificar el cambio
    const solicitud = {
      nombre: datos[filaEncontrada][2],
      correo: datos[filaEncontrada][3],
      tipo: datos[filaEncontrada][4],
      descripcion: datos[filaEncontrada][5],
      estado: nuevo_estado
    };
    enviarCorreoSolicitud(solicitud)

    return "Solicitud " + id + " actualizada a " + nuevo_estado;
  } catch(error) {
    Logger.log(error);
  }
}