// valida y reemplaza campos vacíos por "N/A"
function valorOrDefault(valor) {
  return (valor === "" || valor === null ? "N/A": valor);
}

// clasifica el tipo de solicitud en categoría + prioridad
function clasificarSolicitud(tipo) {
  const clasificacion = {
    "soporte": { categoria: "IT", prioridad: "Alta"},
    "compra": { categoria: "Compras", prioridad: "Media"},
    "permiso especial": { categoria: "RRHH", prioridad: "Baja"}
  };
  const tipoNormalizado = tipo.toString().trim().toLowerCase();
  return clasificacion[tipoNormalizado] || { categoria: "Sin clasificar", prioridad: "N/A"};
}

// arma y envía el correo de confirmación/notificacion
function enviarCorreoSolicitud(datosSolicitud) {
  const asunto = "Confirmación de solicitud";
  const cuerpo = generarMensajeIA(datosSolicitud);
  MailApp.sendEmail(datosSolicitud.correo, asunto, cuerpo); 
}

// calcula el proximo ID disponible revisando los ya usados
function obtenerSiguienteId(sheet) {
  const datos = sheet.getRange(2, 2, sheet.getLastRow(), 1).getValues();
  let maxId = 0;

  for(const fila of datos) {
    const valor = Number(fila[0]);
    if(!isNaN(valor) && valor > maxId) {
      maxId = valor;
    }
  }

  return maxId + 1;
}

function generarMensajeIA(contexto) {
  // credenciales y modelo desde propiedades del script
  const apiKey = PropertiesService.getScriptProperties().getProperty("OPENROUTER_API_KEY");
  const model = PropertiesService.getScriptProperties().getProperty("OPENROUTER_MODEL"); // modelo: gemini 2.5 flash lite

  // instrucciones para la generación del correo
  const prompt =  "Redacta el cuerpo de un correo breve y profesional confirmando la recepción de una solicitud interna de empresa, " +
    "usando estos datos:\n" +
    "datos: " + JSON.stringify(contexto) + "\n" +
    "El correo debe ser corto (máximo 5 líneas), cordial, y mencionar el estado actual.\n" +  
    "no debe incluir firma, nombre de remitente, ni placeholders entre corchetes.\n" + 
    "y menciona brevemente el motivo de la solicitud según la descripción proporcionada.";
  
  // cuerpo de la petición
  const payload = {
    model: model,
    messages: [
      { role: "user", content: prompt}
    ]
  };
  // configuración de la petición HTTP
  const request = {
    method: "post",
    contentType: "application/json",
    headers: {
      "Authorization": "Bearer " + apiKey
    },
    payload: JSON.stringify(payload),
  }

  try{
    // envío de la solicitud al modelo
    const respuesta = UrlFetchApp.fetch("https://openrouter.ai/api/v1/chat/completions", request);
    const datos = JSON.parse(respuesta.getContentText());
    return datos.choices[0].message.content;
  } catch(error) {
    Logger.log(error)
  }
}