import React, { useState } from "react";
import { Navbar } from "./components/navbar";

const categorias = [
  { nombre: "Maquillaje", img: "https://b2ctrendy.vtexassets.com/assets/vtex.file-manager-graphql/images/f4c42967-7e51-422e-909f-5f27c48d2268___18aca88872fd19e393bee2f66cc8d495.png" },
  { nombre: "Cuidado Capilar", img: "https://b2ctrendy.vtexassets.com/assets/vtex.file-manager-graphql/images/4e121887-9409-445b-b966-328c2134dfc9___e50d724c9610ac8236d4e484411ecad2.png" },
  { nombre: "Brochas y Esponjas", img: "https://b2ctrendy.vtexassets.com/assets/vtex.file-manager-graphql/images/5c0c38d6-2a59-4fdd-a45d-87df7c1100c2___03f8d6624e6a6036734c370c8306aa70.png" },
  { nombre: "Accesorios", img: "https://b2ctrendy.vtexassets.com/assets/vtex.file-manager-graphql/images/d3057e86-ca40-47a0-af34-ceb6df6eab6c___7652484894d82d2c373783fc5b8820f5.png" },
];

const productos = [
  { nombre: "Paleta de Rubores Glamblack", imagen: "https://ateneaprofesional.com/cdn/shop/files/AteneaEcommerceV27225.jpg?v=1743916115&width=700", descripcion: "Tiene alta pigmentación con 4 tonos ideales para darle color a tu rostro.", precio: "$44.000", categoria: "Maquillaje" },
  { nombre: "Papel de Arroz Matificante", imagen: "https://ateneaprofesional.com/cdn/shop/files/EC_ATENEA_FEB25_4366.jpg?v=1743915843&width=700", descripcion: "Descubre el secreto para una piel fresca y sin brillos.", precio: "$45.000", categoria: "Accesorios" },
  { nombre: "Bronzer Cremoso en Barra Collection", imagen: "https://ateneaprofesional.com/cdn/shop/files/STICKS-13.webp?v=1749580991&width=700", descripcion: "¡El bronzer perfecto sí existe!", precio: "$20.000", categoria: "Maquillaje" },
  { nombre: "Encrespador Basic", imagen: "https://ateneaprofesional.com/cdn/shop/files/EcommerceAteneaJunio3277.jpg?v=1743915952&width=700", descripcion: "Eleva tus pestañas de manera increíble.", precio: "$10.600", categoria: "Accesorios" },
  { nombre: "Mini Sponge Trio", imagen: "https://ateneaprofesional.com/cdn/shop/files/Atenea-Ecommerce-Enero10027-1080.jpg?v=1743916056&width=700", descripcion: "Esponja para aplicar productos líquidos y cremosos.", precio: "$10.000", categoria: "Brochas y Esponjas" },
  { nombre: "Kit de Brochas Scarlet Rostro X9 Pcs", imagen: "https://ateneaprofesional.com/cdn/shop/files/AteneaMayoEcommerce0633.jpg?v=1743915970&width=700", descripcion: "Acabado profesional en tu maquillaje.", precio: "$180.000", categoria: "Brochas y Esponjas" },
  { nombre: "Polvo Suelto Bakery Pequeño", imagen: "https://ateneaprofesional.com/cdn/shop/files/POLVO_SUELTO_TRASLUCIDO_Mesa_de_trabajo_1_copia.webp?v=1743916117&width=700", descripcion: "Fácil de aplicar y difuminar.", precio: "$22.000", categoria: "Maquillaje" },
  { nombre: "Kit de Brochas Naked", imagen: "https://ateneaprofesional.com/cdn/shop/files/AteneaMayoEcommerce0687_caa53e50-b7fd-4ab0-9cb8-38773d3bf146.jpg?v=1743915963&width=700", descripcion: "Kit ideal para maquillaje profesional.", precio: "$150.000", categoria: "Brochas y Esponjas" },
  { nombre: "Mascarilla Hidratante", imagen: "https://ateneaprofesional.com/cdn/shop/files/AteneaEcommerceV27043.jpg?v=1743916079&width=700", descripcion: "Con colágeno para hidratar y reconstruir.", precio: "$13.000", categoria: "Cuidado Capilar" },
];

export const Landing = () => {
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [paginaActual, setPaginaActual] = useState(1);
  const productosPorPagina = 3;

  const productosFiltrados = categoriaSeleccionada
    ? productos.filter((p) => p.categoria === categoriaSeleccionada)
    : productos;

  const indiceUltimo = paginaActual * productosPorPagina;
  const indicePrimero = indiceUltimo - productosPorPagina;
  const productosMostrados = productosFiltrados.slice(indicePrimero, indiceUltimo);
  const totalPaginas = Math.ceil(productosFiltrados.length / productosPorPagina);

  const cambiarPagina = (num) => setPaginaActual(num);

  const seleccionarCategoria = (categoria) => {
    setCategoriaSeleccionada(categoria);
    setPaginaActual(1); // Reinicia a la primera página
  };

  return (
    <>
      <div className="container-fluid">
        <Navbar />
      
        <div id="carouselExampleRide" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="https://b2ctrendy.vtexassets.com/assets/vtex.file-manager-graphql/images/ba68e703-7844-436e-864c-e214bcaa1430___0f277358a1b0eae9d19d692f8864e28f.jpg" className="d-block w-100" alt="..." />
            </div>
            <div className="carousel-item">
              <img src="https://b2ctrendy.vtexassets.com/assets/vtex.file-manager-graphql/images/f44a09f3-f34c-4def-a17f-22f3cfe2bdf6___41d94cb176a3d330c847d6859d643739.jpg" className="d-block w-100" alt="..." />
            </div>
            <div className="carousel-item">
              <img src="https://b2ctrendy.vtexassets.com/assets/vtex.file-manager-graphql/images/97a7cf2e-7514-4ae9-9798-33bb7dc28ba4___8f1f3077112e399f2566f364cd0c1fdd.jpg" className="d-block w-100" alt="..." />
            </div>
          </div>
        </div>
      </div>

      <div className="container mb-5">
    
        <div className="container text-center my-5">
          <h2 className="mb-5">ELIGE CATEGORÍA</h2>
          <div className="row justify-content-center">
            {categorias.map((cat) => (
              <div className="col-3" key={cat.nombre}>
                <div
                  className="category-circle"
                  style={{
                    cursor: "pointer",
                    border: categoriaSeleccionada === cat.nombre ? "2px solid #f0a" : "none",
                  }}
                  onClick={() => seleccionarCategoria(cat.nombre)}
                >
                  <img src={cat.img} alt={cat.nombre} />
                </div>
                <p className="category-text">{cat.nombre}</p>
              </div>
            ))}
          </div>
          {categoriaSeleccionada && (
            <button className="btn btn-link mt-3" onClick={() => seleccionarCategoria(null)}>
              Ver todas las categorías
            </button>
          )}
        </div>

      
        <h2>DESCUBRE NUESTROS PRODUCTOS</h2>
        <div className="row mt-4 g-4">
          {productosMostrados.length === 0 ? (
            <div className="col-12">
              <p>No hay productos en esta categoría.</p>
            </div>
          ) : (
            productosMostrados.map((prod, idx) => (
              <div className="col-4" key={idx}>
                <div className="card">
                  <div className="card-header">
                    <b>{prod.nombre}</b>
                  </div>
                  <div className="card-body">
                    <img src={prod.imagen} className="d-block w-100" alt={prod.nombre} />
                  </div>
                  <div className="card-footer">
                    {prod.descripcion} <br />
                    <b>Precio:</b> {prod.precio} <br />
                    <b>Categoría:</b> {prod.categoria}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      
        <nav className="mt-4">
          <ul className="pagination justify-content-center">
            {[...Array(totalPaginas)].map((_, i) => (
              <li key={i} className={`page-item ${paginaActual === i + 1 ? "active" : ""}`}>
                <button className="page-link" onClick={() => cambiarPagina(i + 1)}>
                  {i + 1}
                </button>
              </li>
            ))}
          </ul>
        </nav>

     
        <div className="full-width-banner mt-5">
          <img
            src="https://b2ctrendy.vtexassets.com/assets/vtex.file-manager-graphql/images/88c14dcb-b5c0-4725-ae29-f9317c1fce86___ce905684fc8a2d53858b6d8a7f98fe21.jpg"
            alt="Banner"
          />
        </div>
      </div>
    </>
  );
};
