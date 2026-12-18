import { useState } from 'react';
import { iniciarSesion } from '../servicios/api';

export default function Login({ alIniciarSesion }) {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setError('');
    setCargando(true);

    try {
      const resultado = await iniciarSesion(correo.trim(), contrasena);
      alIniciarSesion(resultado);
    } catch (err) {
      setError(err.message || 'No se pudo iniciar sesión');
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className="contenedor-login">
      <form className="tarjeta-login" onSubmit={manejarEnvio}>
        <h1>Iniciar sesión</h1>

        <div className="campo">
          <label htmlFor="correo">Correo</label>
          <input
            id="correo"
            type="text"
            inputMode="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="admindev@dkd"
            required
          />
        </div>

        <div className="campo">
          <label htmlFor="contrasena">Contraseña</label>
          <input
            id="contrasena"
            type="password"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>

        {error && <p className="mensaje-error">{error}</p>}

        <button type="submit" className="boton-primario" disabled={cargando}>
          {cargando ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
    </main>
  );
}
