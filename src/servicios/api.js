const URL_BASE = 'https://dkdingenieriassas.com.co:460/api';

/**
 * Ejecuta una petición HTTP contra el backend y normaliza errores de red/CORS o HTTP.
 */
async function peticion(ruta, opciones = {}, token = null) {
  const encabezados = {
    Accept: 'application/json, text/plain, */*',
    'Accept-Language': 'es-ES,es;q=0.9',
    'Cache-Control': 'no-cache',
    'Content-Type': 'application/json',
    Pragma: 'no-cache',
    ...opciones.headers,
  };

  if (token) {
    encabezados.Authorization = `Bearer ${token}`;
  }

  let respuesta;
  try {
    respuesta = await fetch(`${URL_BASE}${ruta}`, {
      ...opciones,
      headers: encabezados,
    });
  } catch (error) {
    throw new Error(
      `Error de red o CORS al conectar con ${ruta}: ${error.message}`
    );
  }

  const texto = await respuesta.text();
  let datos = null;
  if (texto) {
    try {
      datos = JSON.parse(texto);
    } catch {
      datos = texto;
    }
  }

  if (!respuesta.ok) {
    const mensajeError =
      (datos && typeof datos === 'object' && (datos.message || datos.error)) ||
      `Error HTTP ${respuesta.status}`;
    throw new Error(mensajeError);
  }

  return datos;
}

/**
 * Inicia sesión con correo y contraseña usando el payload requerido por el endpoint.
 */
export async function iniciarSesion(correo, contrasena) {
  const datos = await peticion('/auth/signin', {
    method: 'POST',
    body: JSON.stringify({
      email: correo,
      password: contrasena,
      version: '',
      platform: 'web',
    }),
  });

  const token =
    datos?.token ||
    datos?.accessToken ||
    datos?.access_token ||
    datos?.data?.token ||
    '';

  return { token, datos };
}

/**
 * Obtiene el listado completo de casos.
 */
export async function obtenerCasos(token) {
  const datos = await peticion('/cases/A/ALL/L', { method: 'GET' }, token);
  if (Array.isArray(datos)) {
    return datos;
  }
  if (Array.isArray(datos?.data)) {
    return datos.data;
  }
  return [];
}

/**
 * Envía un mensaje de WhatsApp al número indicado.
 */
export async function enviarMensajeWhatsapp(telefono, mensaje, token) {
  const telefonoLimpio = encodeURIComponent(telefono.trim());
  return peticion(
    `/whatsapp/messages/${telefonoLimpio}`,
    {
      method: 'POST',
      body: JSON.stringify({ message: mensaje }),
    },
    token
  );
}
