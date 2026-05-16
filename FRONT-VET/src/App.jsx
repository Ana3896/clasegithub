import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from "./context/AuthContext.jsx"
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import NavBar from "./components/NavBar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Menu from './components/Menu.jsx';
import { PrivateRoute } from "./routes/PrivateRoutes.jsx";


import ListaClientes from './pages/ListaClientes.jsx';
import NuevoCliente from './pages/NuevoCliente.jsx';
import EditCliente from './pages/EditCliente.jsx';
import "./App.css"
import { useState } from 'react';
import {initialClientes} from "./data/clientes.js"

function App() {

  const [clientes, setClientes] = useState (initialClientes);
  const addCliente = (cliente) => {
    setClientes([...clientes, cliente]);
  }

  return (
    <AuthProvider>
    <BrowserRouter>
    <NavBar/>
      <Routes>
        <Route path='/' element = {<Home />} />
        <Route path='/login' element = {<Login />} />
        <Route path='/dashboard'
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
        }
        />
        <Route path='/' element = {<Menu />} />
        <Route path="/lista" element = {<ListaClientes />} />
        <Route path="/create" element ={<NuevoCliente addCliente={addCliente} />} />
        <Route path="/edit/:id" element ={<EditCliente />} />
          
      </Routes>
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
