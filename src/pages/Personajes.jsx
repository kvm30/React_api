import usePersonaje from "../hooks/userPersonaje";
import "../pages/Personajes.css";

function Personaje({ id }) {
  const personaje = usePersonaje(id);

  if (!personaje) {
    return <h2>Cargando...</h2>;
  }

  return (
    <div className="personaje">
      <img src={personaje.image} alt={personaje.name} />

      <h2>{personaje.name}</h2>
      <p>{personaje.status}</p>
      <p>{personaje.gender}</p>
      <p>{personaje.origin.name}</p>
    </div>
  );
}

function Personajes() {
  const personajes = [1, 2, 3, 4, 5];

  return (
    <div className="contenedor-personajes">
      {personajes.map((id) => (
        <Personaje key={id} id={id} />
      ))}
    </div>
  );
}

export default Personajes;
