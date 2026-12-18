import { useEffect, useState } from 'react';
import { enviarMensajeWhatsapp } from '../servicios/api';

export default function EnviarMensaje({ token, telefonoInicial = '' }) {
  const [telefono, setTelefono] = useState(telefonoInicial);
  const [mensaje, setMensaje] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  const [respuesta, setRespuesta] = useState(null);

  useEffect(() => {
    if (telefonoInicial) {
      setTelefono(telefonoInicial);
    }
  }, [telefonoInicial]);

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setError('');
    setRespuesta(null);
    setEnviando(true);

    try {
      const datos = await enviarMensajeWhatsapp(telefono, mensaje, token);
      setRespuesta(datos ?? { ok: true });
      setMensaje('');
    } catch (err) {
      setError(err.message || 'No se pudo enviar el mensaje');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="modulo modulo-angosto">
      <h2>Enviar mensaje</h2>

      <form onSubmit={manejarEnvio} className="formulario-mensaje">
        <div className="campo">
          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            type="text"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="573114908532"
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="mensaje">Mensaje</label>
          <textarea
            id="mensaje"
            rows="4"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            placeholder="Escribe el mensaje..."
            required
          />
        </div>

        {error && <p className="mensaje-error">{error}</p>}

        {respuesta && (
          <div className="mensaje-exito">
            <strong>Mensaje enviado correctamente.</strong>
            <pre>{JSON.stringify(respuesta, null, 2)}</pre>
          </div>
        )}

        <button type="submit" className="boton-primario" disabled={enviando}>
          {enviando ? 'Enviando...' : 'Enviar'}
        </button>
      </form>
    </section>
  );
}
