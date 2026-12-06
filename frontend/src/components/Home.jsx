import { useEffect, useState } from "react";
import Tarjeta from "./Tarjeta";
import { fetchPlatos } from "../data/almuerzos";

export default function Home() {
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargarMenus() {
      try {
        setLoading(true);
        setError(null);

        const data = await fetchPlatos();
        if (!activo) return;

        const lista = Array.isArray(data) ? data : (data?.content ?? []);
        setMenus(lista);
      } catch (err) {
        if (!activo) return;
        setError(err.message);
        setMenus([]);
      } finally {
        if (activo) {
          setLoading(false);
        }
      }
    }

    cargarMenus();

    return () => {
      activo = false;
    };
  }, []);

  if (loading) {
    return <p>Cargando menús...</p>;
  }

  if (error) {
    return <p>No se pudieron cargar los menús: {error}</p>;
  }

  if (!menus.length) {
    return <p>No hay menús disponibles</p>;
  }

  return (
    <section className="menus-grid">
      {menus.map((menu, index) => (
        <Tarjeta
          key={menu.id ?? menu._id ?? `${menu.dia ?? "plato"}-${index}`}
          menu={menu}
        />
      ))}
    </section>
  );
}