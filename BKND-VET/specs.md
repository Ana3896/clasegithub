Proyecto: API de Veterinaria 
Crear una api REST de gestion de veterinarias, la estructura del pryecto será

api-veterinaria/
├── src/
│   ├── server.js
    └── db.js          # Configuración del servidor
│   ├── config/
│   │   └── database.js       # Conexión a la BD --> MongoDB
│   ├── routes/
│   │   └── task.routes.js # Rutas de la API
│   ├── models/
│   │   └── Task.js     # Modelo de datos
├── .env                # Variables de entorno
├── package.json
|── .gitignore

🧠 Objetivo

Construir una API donde múltiples usuarios puedan:

---> Inicio y cierre de sesión (login)
---> Dashboard (index) 
        campos (home, agenda, clientes, catalogos, configuracion, ayuda, cerrar sesion)
---> Dar de alta/baja/modificar usuarios de la app
      ----Alta (nombre completo, correo, password, confirmar password, perfil)
---> Dar de alta/buscar/lista/editar de clientes
         ---Nuevo cliente datos generales (nombre (apellido(s), nombres) mail, telefono); datos de ubicación (calle, colonia, num exterior/      interior, CP, ciudad, municipio, estado)
         ---Editar cliente datos generales (nombre (s), apellidos, mail, telefono); datos de ubicacion (calle, colonia, num exterior/interior, CP, ciudad, municipio, estado)
---> Dar de alta/baja/modificar mascotas ( nombre, raza, especie, sexo)
---> Dar de alta de servicios (nombre, descripción, costo).
---> Cambiar contraseña (Password, confirmar password (reseña de como debe ser un cambio de contraseña))

___________________


---> Consultar agenda
---> Asignar doctores

Registro de usuarios
Registro de clientes
Registro de mascotas
Registro de servicios

Manejo de roles (super usuario, usuario normal)
---> Super usuario, Que actividades desempeña??
---> Usuario normal, Que actividades desempeña?? 

___________

Organizar su biblioteca
Marcar progreso / estado
No ver datos de otros usuarios

diseño de rutas

GET  /games          => User     obtener todos los juegos
GET  /games/:id      => User     obtener un juego
POST /games          => admin    crear un juego 
PATCH /games         => 