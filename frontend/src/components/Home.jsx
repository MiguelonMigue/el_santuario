import { useEffect, useState } from "react";
import Carrusel from "./Carrusel";
import "bootstrap/dist/css/bootstrap.min.css";
import Tarjeta from "./Tarjeta";
import { fetchPlatos } from "../data/almuerzos";
import Header from "./Header";
import Footer from "./Footer";

const obtenerImagen = (menu) => menu?.img || menu?.imagen || menu?.foto || menu?.urlImagen || "";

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

  const menusConImagen = menus.filter((menu) => Boolean(obtenerImagen(menu)));

  return (
    <div className="home-page">
      <Header />

      <main className="home-main">
        <h1 className="titulo_principal">El Santuario Bistró</h1>
        <h2 className="titulo_secundario">Por favor quien sigue?? Tenemos 23 mesas</h2>

        {loading && (
          <p className="titulo_secundario">Cargando menús...</p>
        )}

        {!loading && error && (
          <p className="titulo_secundario">
            No se pudieron cargar los menús: {error}
          </p>
        )}

        {!loading && !error && !menus.length && (
          <p>No hay menús disponibles</p>
        )}

        {!loading && !error && menus.length > 0 && (
          <section className="carrusel-container">
            <Carrusel menus={menusConImagen} />
          </section>
        )}
      </main>

      <div style={{ width: "100%", maxWidth: "600px", margin: "1.5rem auto" }}>
      <iframe
        title="Ubicación de El Santuario"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.2519832945914!2d-74.03963508635027!3d4.726237122310296!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f85ebd78bfb71%3A0x8bbc45cedf43cdd!2sEl%20Santuario!5e0!3m2!1sen!2sco!4v1796524234982!5m2!1sen!2sco"
        width="600"
        height="450"
        style={{ border: 0, width: "100%", borderRadius: "10px" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>

      <Footer />
    </div>
  );
}