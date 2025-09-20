import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Index from './components/Index';
import About from './components/About';
import Contact from './components/Contact';
import Services from './components/Services';
import Electronics from './components/Electronics';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Index />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/services' element={<Services />} />
        <Route path='/electronics' element={<Electronics />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
