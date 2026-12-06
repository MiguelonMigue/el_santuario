import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Carrusel from "./Carrusel";
import Card from "./Tarjeta";
import { fetchPlatos } from "../data/almuerzos";

const AlmuerzosDia = () => {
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
        // Si tu backend devuelve paginación (ej. { content: [...] }), cambia a data.content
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

  return (
    <div>
      <Header />
      <h1 className="titulo_principal">Le ofrezco del día!!</h1>
      <Card />

      {cargando && <p>Cargando menú del día...</p>}

      {!cargando && error && <p>Error al cargar el menú: {error}</p>}

      {!cargando && !error && !plato && (
        <p>No se encontró información para este día.</p>
      )}

      {!cargando && !error && plato && (
        <div key={plato.id}>
          <h2 className="subtitulo_uno">{plato.dia}</h2>
          <p>{plato.entradas} {plato.opcional}</p>
          <p>{plato.carnes}</p>
          <p>{plato.pescados}</p>
          <p>{plato.arrozEspecial}</p>
          <p>{plato.acompanamientos}</p>
          <p>{plato.harinaPrincipal}</p>
          <p>{plato.ensalada}</p>
        </div>
      )}

      <Carrusel />
      <Footer />
    </div>
  );
};

export default AlmuerzosDia;