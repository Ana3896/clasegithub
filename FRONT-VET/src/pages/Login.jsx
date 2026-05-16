import React from "react";
import { useState, useContext } from "react"; 
import { AuthContext } from "../context/AuthContext";
function Login() {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const { login } = useContext(AuthContext);

  const handleSubmit = (e) => {
      e.preventDefault();
        login(username, password);
    }

    return (
        <form onSubmit={handleSubmit}>
            <h2>Acceso al sistema</h2>
            <input 
                type="text" 
                placeholder="micorreo@ejemplo.com" 
                id="email" 
                onChange={(e) => setUsername(e.target.value)}/>
            <input 
                type="password" 
                placeholder="Password" 
                id="password" 
                onChange={(e) => setPassword(e.target.value)}/>
            <button type="submit">Acceder</button>
            <input
                type="text"
                placeholder="Olvidaste tu contraseña?"
                id="olvidar"/>
            <input
                type="text"
                placeholder="No tienes una cuenta? Registrarse"/>
        </form>
    );
}

export default Login;

        