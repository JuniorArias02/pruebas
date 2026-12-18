import { useEffect, useState } from 'react';
import { obtenerCasos } from '../servicios/api';

export default function ListaCasos({ token, alSeleccionarTelefono }) {
  const [casos, setCasos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  async function cargarCasos() {
    setCargando(true);
    setError('');
    try {
      const lista = await obtenerCasos(token);
      setCasos(lista);
    } catch (err) {
      setError(err.message || 'Error al cargar los casos');
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarCasos();
  }, [token]);

  return (
    <section className="modulo">
      <div className="encabezado-modulo">
        <h2>Casos ({casos.length})</h2>
        <button
          type="button"
          className="boton-secundario"
          onClick={cargarCasos}
          disabled={cargando}
        >
          {cargando ? 'Cargando...' : 'Recargar'}
        </button>
      </div>

      {error && <p className="mensaje-error">{error}</p>}

      {!cargando && !error && casos.length === 0 && (
        <p className="texto-vacio">No hay casos registrados.</p>
      )}

      {casos.length > 0 && (
        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Estado</th>
                <th>Tipo</th>
                <th>Fecha ingreso</th>
                <th>Beneficiario</th>
                <th>Teléfono</th>
                <th>Especialidad</th>
                <th>Procedimiento</th>
                <th>Entidad</th>
                <th>Sede</th>
                <th>Responsable</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {casos.map((caso) => {
                const telefono =
                  caso.beneficiaryData?.phoneNumberIn ||
                  caso.beneficiaryData?.phoneNumber ||
                  '';

                return (
                  <tr key={caso.id}>
                    <td>{caso.id}</td>
                    <td>{caso.state || '-'}</td>
                    <td>{caso.type || '-'}</td>
                    <td>{caso.dateAdmission || '-'}</td>
                    <td>{caso.beneficiaryData?.name || '-'}</td>
                    <td>{telefono || '-'}</td>
                    <td>{caso.specialtyData?.name || '-'}</td>
                    <td>{caso.procedure || '-'}</td>
                    <td>{caso.entityData?.name || '-'}</td>
                    <td>{caso.branchName || '-'}</td>
                    <td>{caso.responsible || '-'}</td>
                    <td>
                      {telefono ? (
                        <button
                          type="button"
                          className="boton-tabla"
                          onClick={() => alSeleccionarTelefono(telefono)}
                        >
                          Enviar mensaje
                        </button>
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
