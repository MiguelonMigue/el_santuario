export default function Tarjeta({ menu }) {
  const plato = menu ?? {};
  const titulo = plato.dia ? `Menú del ${plato.dia}` : (plato.nombre ?? "Menú del día");

  return (
    <article className="tarjeta">
      {plato.urlImagen && (
        <img
          src={plato.urlImagen}
          alt={titulo}
          className="tarjeta-imagen"
        />
      )}

      <h3>{titulo}</h3>

      {plato.entrada && (
        <p className="tarjeta-campo">
          <strong>Entrada:</strong> {plato.entrada}
        </p>
      )}

      {plato.proteina && (
        <p className="tarjeta-campo">
          <strong>Proteína:</strong> {plato.proteina}
        </p>
      )}

      {plato.acompanamiento && (
        <p className="tarjeta-campo">
          <strong>Acompañamiento:</strong> {plato.acompanamiento}
        </p>
      )}

      {plato.precio !== undefined && plato.precio !== null && (
        <p className="tarjeta-precio">${plato.precio}</p>
      )}
    </article>
  );
}