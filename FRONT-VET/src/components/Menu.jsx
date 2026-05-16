import React from "react";
import { Link } from "react-router-dom";
import EditarCliente from "../pages/EditCliente";
import ListaClientes from "../pages/ListaClientes";

export default function Menu(){

    return (
      <ul className="nav flex-column nav-expand-sm bg-dark">
          <li className="container-fluid">
            <li className="nav-item">
                <a className="nav-link active" aria-current="page">Home</a>
            </li>
          </li>
          <li className="nav-item dropdown">
                        <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Clientes
                        </a>
                    <ul className="dropdown-menu">
                      <li><a className="dropdown-item" href="/lista">Lista</a></li>
                      <li><hr className="dropdown-divider"></hr></li>
                      <li><a className="dropdown-item" href="/create">Nuevo</a></li>
                      <li><hr className="dropdown-divider"></hr></li>
                      <li><a className="dropdown-item" href="/edit/id:">Editar</a></li>
                    </ul>
          </li>
          <li className="nav-item dropdown">
                        <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Servicios
                        </a>
                  <ul className="dropdown-menu">
                    <li><a className="dropdown-item" href="/lista">Lista</a></li>
                    <li><hr className="dropdown-divider"></hr></li>
                    <li><a className="dropdown-item" href="/create">Nuevo</a></li>
                  </ul>    
          </li>
          <li className="nav-item dropdown">
                          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Usuarios
                          </a>
                  <ul className="dropdown-menu">
                      <li><a className="dropdown-item" href="/lista">Nuevo</a></li>
                      <li><hr className="dropdown-divider"></hr></li>
                      <li><a className="dropdown-item" href="/create">Cambiar contraseña</a></li>
                  </ul>  
          <li className="nav-item">
              <a className="nav-link active" aria-current="page">Cerrar Sesión</a>
          </li>  
          </li>
      </ul>
)}





