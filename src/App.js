import logo from './logo.svg';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/home/Home';
import Productos from './pages/productos/Productos';
import Formulario from './pages/formulario/Formulario';
import Detalle from './pages/detalle/Detalle';
import Footer from './components/footer/Footer';
import Navbar from './components/navbar/Navbar';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/productos' element={<Productos />} />
          <Route path='/formulario' element={<Formulario />} />
          <Route path='/detalle' element={<Detalle />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
