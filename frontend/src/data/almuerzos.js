
export   const platos = [{
  id: 1, 
  dia: 'lunes',
  entradas: 'Cazuela de lentejas, sopa de arroz, crema de tomate ó fruta',
  proteinas: 'Carne en bistec, cerdo en piña, pollo hawaiano, pollo en salsa belutec, trucha en maracuyá',
  acompanamientos: 'Arroz, papa mayonesa, tajadas de plátano, torta de vainilla y ensalada de espinaca con melón',
  menu2: 'Arroz con pollo'
}]


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function fetchPlatos() {
  try {
    const response = await fetch(`${API_URL}/platos`);
    if (!response.ok) {
      throw new Error('Error fetching platos');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}