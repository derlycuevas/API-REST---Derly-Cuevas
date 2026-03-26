const express = require('express');
const router = express.Router();

const {
    listarUsuarios,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario,
    login,
    validarToken,
    perfil,
    dashboard
} = require('./controller.js');

// Rutas
router.get('/', listarUsuarios);
router.post('/', crearUsuario);
router.put('/:id', actualizarUsuario);
router.delete('/:id', eliminarUsuario);

//Login
router.post('/login', login)

// Ruta protegida
router.get('/perfil', validarToken, perfil);
router.get('/dashboard', validarToken, dashboard);


module.exports = router;
