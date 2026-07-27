# Automatización de Gestión de Solicitudes

Herramienta desarrollada en Google Apps Script para automatizar la recepción, clasificación y seguimiento de solicitudes internas de una empresa, usando Google Forms, Google Sheets y consumo de una API externa.

## Flujo general

```
Google Form
    ↓
Google Sheets
    ↓
Google Apps Script
    ├── Genera ID único
    ├── Clasifica por tipo (categoría + prioridad)
    ├── Consulta API externa (OpenRouter)
    ├── Envía correo personalizado por IA
    └── Actualiza estado / notifica
           ↓
     Dashboard (métricas en tiempo real)
```

## Funcionalidades

- **Recepción automática**: un Google Form registra las solicitudes en una hoja de cálculo.
- **Procesamiento automático** (`onFormSubmit`): genera un ID único, registra fecha, asigna estado inicial "Pendiente" y clasifica la solicitud según su tipo.
- **Integración con API externa**: se consulta un modelo de lenguaje (vía OpenRouter) para generar correos de confirmación y notificación personalizados según el contexto real de cada solicitud (nombre, tipo, descripción, estado).
- **Menú personalizado** ("Gestión de solicitudes") con opciones para procesar solicitudes manualmente, actualizar estado, enviar notificaciones y generar reportes.
- **Sidebar** para actualizar el estado de una solicitud (Pendiente / En proceso / Completada / Rechazada), con notificación automática por correo al cambiar el estado.
- **Dashboard**: hoja con métricas en tiempo real (total de solicitudes, por estado, por categoría, por prioridad) usando fórmulas nativas de Sheets (`COUNTIF`, `COUNTA`).

## Estructura del proyecto

| Archivo | Contenido |
|---|---|
| `Triggers.gs` | `onFormSubmit`: procesamiento automático de nuevas solicitudes |
| `Menu.gs` | `onOpen`: creación del menú personalizado |
| `Sidebar.gs` | `abrirSidebarEstado`, `actualizarEstadoSolicitud` |
| `Acciones.gs` | `procesarSolicitudSeleccionada`, `enviarNotificacionManual` |
| `Reportes.gs` | `generarReporte` |
| `Dashboard.gs` | `crearDashboard` |
| `Utils.gs` | Funciones compartidas: `valorOrDefault`, `clasificarSolicitud`, `enviarCorreoSolicitud`, `generarMensajeIA`, `obtenerSiguienteId` |
| `SidebarEstado.html` | Interfaz del panel lateral para actualizar estado |

## Configuración necesaria

Este proyecto requiere las siguientes **Propiedades del script** (Project Settings → Script Properties), que no se incluyen en este repositorio por seguridad:

| Propiedad | Descripción |
|---|---|
| `OPENROUTER_API_KEY` | API key de OpenRouter para la generación de correos |
| `OPENROUTER_MODEL` | Modelo a utilizar (ej. `google/gemini-2.5-flash-lite`) |

## Tecnologías

- Google Apps Script (JavaScript)
- Google Forms / Google Sheets
- HTML/CSS/JS (sidebar)
- API REST externa (OpenRouter)

## Nota

Proyecto desarrollado como práctica para un proceso de selección, cubriendo el flujo completo: automatización, triggers, interfaces personalizadas (menú y sidebar), dashboards con fórmulas dinámicas, y consumo de APIs externas.

## Autor

**Juan Correa**  
Correo electrónico: juandev201305@gmail.com  
GitHub: [juandev201305](https://github.com/juandev201305)  
Repositorio: [gestion-solicitudes-apps-script](https://github.com/juandev201305/gestion-solicitudes-apps-script)
