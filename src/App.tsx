import { Configuracoes } from './pages/Configuracoes';
import { Clientes } from './pages/Clientes';
import { Financeiro } from './pages/Financeiro';
import { DollarSign } from 'lucide-react'; // Certifique-se de que o DollarSign está importado do lucide-react
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { Produtos } from './pages/Produtos';
import { PDV } from './pages/PDV';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="produtos" element={<Produtos />} />
          <Route path="pdv" element={<PDV />} />
  <Route path="clientes" element={<Clientes />} />
  <Route path="financeiro" element={<Financeiro />} />
          <Route path="configuracoes" element={<Configuracoes />} /> 
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;