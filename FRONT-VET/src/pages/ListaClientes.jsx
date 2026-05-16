import React from "react"

export default function ListaClientes (clientes){ 
    return(
    <div className="container mt-3">
            <h2>Lista de Clientes</h2>
            <table className="table table-striped mt-3">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Apellido Paterno</th>
                        <th>Apellido Materno</th>
                        <th>e-Mail</th>
                        <th>Teléfono</th>
                        <th>BotonVer</th>
                    </tr>
                </thead>
                <tbody>
                    
                </tbody>
            </table>
        </div> 
    )
} 
