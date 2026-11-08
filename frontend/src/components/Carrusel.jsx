import Carousel from 'react-bootstrap/Carousel';
import Button from 'react-bootstrap/esm/Button';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';


const Carrusel = () => {
  const navigate = useNavigate();
  const irAlmuerzoDetalle = (id) =>{
    navigate(`/almuerzoDia/${id}`)
  }
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() =>{
    fetch('http://localhost:8080/menuDia')
    .then(res=>res.json())
    .then(resultado=>{
      setData(resultado);
      setLoading(false);
      console.log("Data obtenida con éxito", data);
      
    })
    .catch(error=>{
      console.error("Error al obtener los datos", error);
    })
  }, []);
 
 if(loading){
  return <div>Cargando...</div>
 }
  if(data.length===0){
    return <div>No hay menús disponibles</div>
  }
  if(error){
    return <div>Error al cargar los menús</div>
  }



  return (
    <div className='d-flex justify-content-center'>
      <Carousel data-bs-theme="dark" >
        {Array.isArray(data) && data.length > 0 ?(
        data.map((almuerzo)=>(
            <Carousel.Item key={almuerzo.id}>
        <img className='imgCarrusel'
          src={almuerzo.img}
          alt="First slide"
         
        />
        <Carousel.Caption>
          <h5 className='dia'>{almuerzo.nombre}</h5>
          <p className='menu'>{almuerzo.menu1}</p>
          <p className='menu'>{almuerzo.menu2}</p>
          <Button className='primary' onClick={()=>irAlmuerzoDetalle(almuerzo.id)}>Ver más detalle</Button>
        </Carousel.Caption>
      </Carousel.Item>
        ))
      ): (
        <div className='text-center'>No hay menús disponibles</div>
      )}
    </Carousel>
    </div>
  )
}

export default Carrusel
