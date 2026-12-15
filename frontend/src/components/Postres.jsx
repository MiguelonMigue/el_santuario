import Header from "./Header"
import Footer from "./Footer"
const Postres = () => {
  const postrecitos =[{
    id: 1,
    nombre: "Arroz con leche",
    precio: "$5.0k",
    img: "https://images.aws.nestle.recipes/resized/8f32bac9dd1f380ae56bfe3903140cab_rice_pudding_rn_1200_628.jpg"
  },{
    id: 2,
    nombre: "Postre de limón",
    precio: "$6.0k",
    img: "https://alqueriauploads.s3.us-east-1.amazonaws.com/prod/postre_de_limon_banner_mobile_e5edf4ebe5.webp"
  },{
    id: 3,
    nombre: "Merenguitos",
    precio: "$4.0k",
    img:"https://cdn0.uncomo.com/es/posts/5/9/2/como_hacer_suspiros_de_merengue_26295_600.jpg"
  },{
    id:4,
    nombre:"Brazo de reina",
    precio:"$8.0k",
    img: "https://sweetysalado.com/wp-content/uploads/2013/02/BrazodeReina1.jpg"
  },{
    id: 5,
    nombre:"Milhoja",
    precio: "$8.0k",
    img: "https://www.elespectador.com/wp-content/uploads/elespectador/DOO3GH5WCNCPBKACDII674BYNE.jpg"
  },{
    id:6,
    nombre: "Matrimonio santuario",
    precio: "8.0k",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRwtDtd6J8fSbDz_KHs0oacZ2uNFdvfDus9RP2HguFQsD2pkicF42-PYsM&s=10"
  }]
  return (
    <div>
        <Header/>
        <h1 style={{color: "green"}}>¡¡¡De postres le ofrezco!!!</h1>
        {postrecitos.map((postrecito)=>(
          <div key={postrecito.id}>
            <h2 className="titulo_secundario">{postrecito.nombre}</h2>
            <p>{postrecito.precio}</p>
            <img src={postrecito.img} alt="" width="200" height="200"
            style={{padding: "10px", margin:"15px", border: "2px solid purple"}} />  
          </div>
        ))}
       <Footer/>
    </div>
  )
}

export default Postres
