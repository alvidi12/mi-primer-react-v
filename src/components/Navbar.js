import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return(
        <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
            <div className="container-fluid">
                <Link className='navbar-brand' to='/'>Logo de mi Web</Link>
                <div className='navbar-nav d-flex flex-row gap-3'>
                    <Link className='nav-link' to='/'>Inicio</Link>
                    <Link className='nav-link' to='/Nosotros'>Nosotros</Link>
                </div>
            </div>
        </nav> 
    );
}

export default Navbar;