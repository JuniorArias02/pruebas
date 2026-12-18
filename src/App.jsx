import { useState } from 'react';
import Login from './componentes/Login';
import ListaCasos from './componentes/ListaCasos';
import EnviarMensaje from './componentes/EnviarMensaje';

const CLAVE_TOKEN = 'dkd_token';

export default function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem(CLAVE_TOKEN) || ''
  );
  const [autenticado, setAutenticado] = useState(() =>
    Boolean(localStorage.getItem(CLAVE_TOKEN))
  );
  const [moduloActivo, setModuloActivo] = useState('casos');
  const [telefonoSeleccionado, setTelefonoSeleccionado] = useState('');

  function manejarInicioSesion({ token: nuevoToken }) {
    if (nuevoToken) {
      localStorage.setItem(CLAVE_TOKEN, nuevoToken);
      setToken(nuevoToken);
    }
    setAutenticado(true);
  }

  function cerrarSesion() {
    localStorage.removeItem(CLAVE_TOKEN);
    setToken('');
    setAutenticado(false);
    setModuloActivo('casos');
    setTelefonoSeleccionado('');
  }

  function irAEnviarMensaje(telefono) {
    setTelefonoSeleccionado(telefono);
    setModuloActivo('mensaje');
  }

  if (!autenticado) {
    return <Login alIniciarSesion={manejarInicioSesion} />;
  }

  return (
    <div className="aplicacion">
      <header className="barra-superior">
        <nav className="navegacion">
          <button
            type="button"
            className={
              moduloActivo === 'casos' ? 'pestana activa' : 'pestana'
            }
            onClick={() => setModuloActivo('casos')}
          >
            Casos
          </button>
          <button
            type="button"
            className={
              moduloActivo === 'mensaje' ? 'pestana activa' : 'pestana'
            }
            onClick={() => setModuloActivo('mensaje')}
          >
            Enviar mensaje
          </button>
        </nav>

        <button
          type="button"
          className="boton-secundario"
          onClick={cerrarSesion}
        >
          Cerrar sesión
        </button>
      </header>

      <main className="contenido">
        {moduloActivo === 'casos' ? (
          <ListaCasos
            token={token}
            alSeleccionarTelefono={irAEnviarMensaje}
          />
        ) : (
          <EnviarMensaje
            token={token}
            telefonoInicial={telefonoSeleccionado}
          />
        )}
      </main>
    </div>
  );
}
