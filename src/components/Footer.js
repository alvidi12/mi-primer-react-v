import React from "react";
import { Link } from "react-router-dom";

function Footer() {
    return(
        <footer className='bg-dark text-light py-4 mt-5'>
            <div className="container text-center">
                <h5>Mi Web con React</h5>
                <p>Todos los derechos reservados a mi</p>
                <small>© 2025 mi web con React 🦕</small>
            </div>

        </footer>
    );
}

export default Footer;