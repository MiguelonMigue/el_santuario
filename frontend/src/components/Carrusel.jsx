import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Carousel from 'react-bootstrap/Carousel';
import Button from 'react-bootstrap/Button';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const Carrusel = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const irAlmuerzoDetalle = (id) => {
    navigate(`/almuerzoDia/${id}`);
  };

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_URL}/menuDia`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Error HTTP: ${res.status}`);
        }
        return res.json();
      })
      .then((resultado) => {
        setData(resultado);
        setError(false);
        console.log('Data obtenida con éxito', resultado);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error('Error al obtener los datos', err);
          setError(true);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  if (loading) {
    return <div>Cargando...</div>;
  }

  if (error) {
    return <div>Error al cargar los menús</div>;
  }

  if (!Array.isArray(data) || data.length === 0) {
    return <div>No hay menús disponibles</div>;
  }

  return (
    <div className='d-flex justify-content-center'>
      <Carousel data-bs-theme='dark'>
        {data.map((almuerzo) => (
          <Carousel.Item key={almuerzo.id}>
            <img
              className='imgCarrusel'
              src={almuerzo.img}
              alt={almuerzo.nombre || 'Menú del día'}
            />
            <Carousel.Caption>
              <h5 className='dia'>{almuerzo.nombre}</h5>
              <p className='menu'>{almuerzo.menu1}</p>
              <p className='menu'>{almuerzo.menu2}</p>
              <Button
                variant='primary'
                onClick={() => irAlmuerzoDetalle(almuerzo.id)}
              >
                Ver más detalle
              </Button>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default Carrusel;