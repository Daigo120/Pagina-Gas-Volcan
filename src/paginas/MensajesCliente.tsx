import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchApi } from "../servicios/api";

interface Mensaje {
  id: number;
  mensaje: string;
  fecha: string;
  respondido: boolean;
  respuesta: string | null;
}

function MensajesCliente() {
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarMensajes = async () => {
      try {
        const res = await fetchApi("/mensajeria/mis-mensajes");
        if (!res.ok) {
          setError("No fue posible cargar tus mensajes. Intenta nuevamente.");
          return;
        }
        setMensajes(await res.json());
      } catch (e) {
        console.error("Error al cargar mis mensajes:", e);
        setError("No fue posible conectar con el servidor.");
      } finally {
        setCargando(false);
      }
    };
    cargarMensajes();
  }, []);

  return (
    <div className="container mt-5 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Mis Mensajes</h2>
        <Link to="/contacto" className="btn btn-warning">Enviar otro mensaje</Link>
      </div>

      {cargando ? (
        <p className="text-center">Cargando tus mensajes...</p>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : mensajes.length === 0 ? (
        <div className="alert alert-info">
          Aún no has enviado mensajes al administrador.
        </div>
      ) : (
        <div className="row g-3">
          {mensajes.map((msg) => (
            <div className="col-12" key={msg.id}>
              <div className="card shadow-sm">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <strong>Mensaje del {new Date(msg.fecha).toLocaleString("es-CL")}</strong>
                  {msg.respondido ? (
                    <span className="badge bg-success">Respondido</span>
                  ) : (
                    <span className="badge bg-warning text-dark">Pendiente de respuesta</span>
                  )}
                </div>
                <div className="card-body">
                  <h6 className="fw-bold">Tu mensaje</h6>
                  <p className="mb-3" style={{ whiteSpace: "pre-wrap" }}>{msg.mensaje}</p>
                  <hr />
                  <h6 className="fw-bold text-success">Respuesta del administrador</h6>
                  {msg.respondido && msg.respuesta ? (
                    <div className="p-3 bg-light border rounded" style={{ whiteSpace: "pre-wrap" }}>
                      {msg.respuesta}
                    </div>
                  ) : (
                    <p className="text-muted mb-0">El administrador aún no ha respondido este mensaje.</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MensajesCliente;
