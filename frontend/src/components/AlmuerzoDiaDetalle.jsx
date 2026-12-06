import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Card from "react-bootstrap/Card";
import { fetchPlatos } from "../data/almuerzos";

const AlmuerzoDiaDetalle = () => {
  const { id } = useParams();
  const [platos, setPlatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarPlatos = async () => {
      setCargando(true);
      setError(null);
      try {
        const data = await fetchPlatos();
        setPlatos(Array.isArray(data) ? data : data.content || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    cargarPlatos();
  }, [id]);

  const plato = platos.find((item) => Number(item.id) === Number(id));

  if (cargando) {
    return <p>Cargando detalle del menú...</p>;
  }

  if (error) {
    return <p>Error al cargar el menú: {error}</p>;
  }

  if (!plato) {
    return <p>No se encontró el menú para el ID seleccionado.</p>;
  }

  return (
    <div>
      <h1>Menú del día</h1>
      <h2>{plato.dia}</h2>

      <Card>
        <Card.Body>
          <Card.Text>{plato.menu1}</Card.Text>
        </Card.Body>
      </Card>
      <br />
      <Card>
        <Card.Body>
          <Card.Text>{plato.menu2}</Card.Text>
          {plato.img && (
            <Card.Img variant="top" src={plato.img} className="img-tarjeta" />
          )}
        </Card.Body>
      </Card>

      <p>
        <strong>Entradas: </strong>
        {plato.entradas}
      </p>
      <p>
        <strong>Acompañamientos: </strong>
        {plato.acompanamientos}
      </p>
      <p>
        <strong>Arroz: </strong>
        {plato.harinaPrincipal}
      </p>
      <p>
        <strong>Ensalada: </strong>
        {plato.ensalada}
      </p>
    </div>
  );
};

export default AlmuerzoDiaDetalle;