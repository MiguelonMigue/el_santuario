import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Carousel from "react-bootstrap/Carousel";
import Button from "react-bootstrap/Button";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080/menuDia").replace(/\/+$/, "");

export function Carrusel({ menus: menusProp }) {
  const navigate = useNavigate();
  const [data, setData] = useState(Array.isArray(menusProp) ? menusProp : []);
  const [loading, setLoading] = useState(!Array.isArray(menusProp));
  const [error, setError] = useState(false);

  const irAlmuerzoDetalle = (id) => {
    navigate(`/almuerzoDia/${id}`);
  };

  useEffect(() => {
    if (Array.isArray(menusProp)) {
      setData(menusProp);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const endpoint = BASE_URL.endsWith("/platos") ? BASE_URL : `${BASE_URL}`;

    setLoading(true);
    setError(false);

    fetch(endpoint, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Error HTTP: ${res.status}`);
        }
        return res.json();
      })
      .then((resultado) => {
        const lista = Array.isArray(resultado) ? resultado : (resultado?.content ?? []);
        setData(lista);
        setError(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.error("Error al obtener los datos del carrusel:", err);
          setError(true);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [menusProp]);

  if (loading) {
    return <div>Cargando carrusel...</div>;
  }

  if (error) {
    return <div>Error al cargar los menús del carrusel</div>;
  }

  const itemsConImagen = (Array.isArray(data) ? data : []).filter(
    (item) => Boolean(item?.urlImagen || item?.img || item?.imagen)
  );

  if (itemsConImagen.length === 0) {
    return <div>No hay menús con imagen disponibles</div>;
  }

  return (
    <div className="d-flex justify-content-center my-4">
      <Carousel data-bs-theme="dark" className="w-100" style={{ maxWidth: "900px" }}>
        {itemsConImagen.map((almuerzo, index) => {
          const srcImagen = almuerzo.urlImagen || almuerzo.img || almuerzo.imagen;

          return (
            <Carousel.Item key={almuerzo.id ?? almuerzo._id ?? index}>
              <img
                className="imgCarrusel d-block w-100"
                src={srcImagen}
                alt={almuerzo.dia ? `Menú del ${almuerzo.dia}` : "Menú del día"}
                style={{ height: "380px", objectFit: "cover", borderRadius: "10px" }}
              />
              <Carousel.Caption
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.85)",
                  borderRadius: "8px",
                  padding: "0.75rem 1rem",
                }}
              >
                <h5 className="dia">{almuerzo.dia ? `Menú ${almuerzo.dia}` : "Menú día"}</h5>
                {almuerzo.entrada && <p className="menu mb-1">{almuerzo.entrada}</p>}
                {almuerzo.proteina && <p className="menu mb-1">{almuerzo.proteina}</p>}
                {almuerzo.acompanamiento && (
                  <p className="menu mb-2">{almuerzo.acompanamiento}</p>
                )}
                {almuerzo.id != null && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => irAlmuerzoDetalle(almuerzo.id)}
                  >
                    Ver más detalle
                  </Button>
                )}
              </Carousel.Caption>
            </Carousel.Item>
          );
        })}
      </Carousel>
    </div>
  );
}

export default Carrusel;