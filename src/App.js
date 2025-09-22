import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';

function App() {
  return (
    <Router> {/* Habilita la navegacion en el proyecto */}
      <Navbar /> {/* Agregando el navbar a todas las paginas */}
      <Routes>
        <Route path='/' element={<Home />}/> {/* Agregando la ruta de inicio (Home) */}
        <Route path='/Nosotros' element={<About />}/> {/* Agregando la ruta de inicio (Home) */}
      </Routes>
    <Footer /> {/* Agregando el footer a todas las paginas */}
    
    </Router>
    
  );
}

export default App;
