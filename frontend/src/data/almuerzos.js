const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/menuDia";

export async function fetchPlatos() {
  const response = await fetch(`${API_URL}/platos`);
  if (!response.ok) {
    throw new Error(`Error al obtener platos (${response.status})`);
  }
  return await response.json();
}