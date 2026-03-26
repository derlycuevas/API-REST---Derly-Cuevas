// Cargar variables de entorno
require('dotenv').config();

const express = require('express');
const app = express();

// Usar el puerto desde .env con fallback a 3000
const PORT = process.env.PORT || 3000;


//Middleware Json
app.use(express.json());


// Middleware registro
app.use((req, res, next) => {
    console.log(
    `[${new Date().toLocaleString()}] Método: ${req.method} - Ruta: ${req.url}`
    );
    next();
});

//Rutas
const usuariosRoutes = require('./routes');
app.use('/usuarios', usuariosRoutes);


//El servidor
app.listen(PORT, () => {
    console.log('Servidor activo en http://localhost:3000 ');
});