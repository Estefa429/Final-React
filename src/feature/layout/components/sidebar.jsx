import React from 'react'
import { Link } from 'react-router-dom'
import './style.css';

export const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="logo">
                <img src="https://uspto.report/TM/88607353/mark" alt="" className='img-center ' />
            </div>
            <div className="menu" >
                <ul>
                    <li className="nav-item mt-5"><Link to="/app/home" className='link'>Inicio</Link></li>
                    {/* <li><Link to="/app/catalog" className='link'>Catalogo</Link></li> */}
                    <li><Link to="/app/category" className='link'>Categorías</Link></li>
                    <li><Link to="/app/products" className='link'>Productos</Link></li>
                    <li><Link to="/app/services" className='link'>Servicios</Link></li>
                    <li><Link to="/app/clients" className='link'>Clientes</Link></li>
                    <li><Link to="/app/providers" className='link'>Proveedores</Link></li>
                    <li><Link to="/app/administreitor" className='link'>Administrador</Link></li>
                    <li><Link to="/app/roles" className='link'>Roles</Link></li>
                    {/* <li><Link to="/login" className='link'>Salir</Link></li> */}
                </ul>
            </div>
        </div>
    )
}
