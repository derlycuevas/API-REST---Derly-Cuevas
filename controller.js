const usuarios = [];


// GET
const listarUsuarios = (req, res) => {
    res.json({
        mensaje: 'Lista de usuarios',
        usuarios
    });
};


const crearUsuario = (req, res) => {
    const { nombre, edad } = req.body;

    //Validar Campos vacios
    if (!nombre || edad === undefined) {
        return res.status(400).json({
            mensaje: 'El Nombre y La Edad Son Obligatorios'
        });
    }

//Validar tipo de dato

    if (typeof nombre !== 'string') {
        return res.status(400).json({
            mensaje: 'El Nombre Debe Ser Un Texto'
        });
    }

    if (typeof edad !== 'number') {
        return res.status(400).json({
            mensaje: 'La Edad Debe Ser Un Número'
        });
    }

//Validacion logica adicional 

    if (edad <= 0) {
        return res.status(400).json({
            mensaje: 'La Edad Debe Ser Mayor a 0'
        });
    }

    const nuevoUsuario = {
        id: usuarios.length + 1,
        nombre,
        edad
    };

    usuarios.push(nuevoUsuario);

    res.status(201).json({
        mensaje: '¡Usuario Creado Correctamente!',
        usuario: nuevoUsuario
    });
};


// PUT
const actualizarUsuario = (req, res) => {
    const id = parseInt(req.params.id);
    const { nombre, edad } = req.body;

    const usuario = usuarios.find(u => u.id === id);
    if (!usuario) {
        return res.status(404).json({
        mensaje: 'Usuario no encontrado'
    });
    }

    usuario.nombre = nombre;
    usuario.edad = edad;

    res.json({
        mensaje: '¡Usuario actualizado correctamente!',
        usuario
    });
};

// DELETE
const eliminarUsuario = (req, res) => {
    const id = parseInt(req.params.id);
    const index = usuarios.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({
        mensaje: 'Usuario no encontrado'
    });
    }

    const eliminado = usuarios.splice(index, 1);

    res.json({
        mensaje: '¡Usuario eliminado correctamente!',
        usuario: eliminado[0]
    });
};



// Lee variables de entorno (ya cargadas en app.js)
const ADMIN_USER = process.env.ADMIN_USER || 'Derly';
const ADMIN_PASS = process.env.ADMIN_PASS || '1704';
const SECRET_PREFIX = process.env.SECRET_PREFIX || 'Clave-2026-Secret';


// Login con token simple
const login = (req, res) => {
    const { usuario, password } = req.body;


// Validar campos
    if (!usuario || !password) {
        return res.status(400).json({
            success: false,
            mensaje: 'Usuario y Contraseña Son Obligatorios'
        });
    }

// Validar credenciales
    if (usuario === ADMIN_USER && password === ADMIN_PASS) {

// ✅ Generar token simple
    const token = `token-${SECRET_PREFIX}-${Date.now()}`;
        return res.status(200).json({
            success: true,
            mensaje: '¡Acceso permitido, Bienvenido!',
            data: {token}
        });
    } else {
        return res.status(401).json({
            success: false,
            mensaje: 'Acceso denegado'
        });
    }
};

// Middleware de validación de token
const validarToken = (req, res, next) => {
    let token = req.headers['authorization'];

// Validar que el token exista
    if (!token) {
        return res.status(401).json({
            success: false,
            mensaje: 'Token no proporcionado. Acceso denegado'
        });
    }


    // Permitir formato "Bearer token-..."
    if (token.startsWith('Bearer ')) {
        token = token.slice(7);
    }

    if (!token.startsWith(SECRET_PREFIX)) {
        return res.status(401).json({
            success: false,
            mensaje: 'Token inválido. Acceso denegado'
        });
    }

// Token válido → continuar
    next();
};

// Ruta protegida: perfil
    const perfil = (req, res) => {
        res.json({
            mensaje: '¡Acceso permitido al perfil!',
            usuario: ADMIN_USER
        });
    };

//Ruta protegida 2: Dashboard

    const dashboard = (req, res) => {
        res.status(200).json({
            success: true,
            mensaje: 'Acceso permitido al dashboard'
        });
    };


// ✅ Exportaciones CORRECTAS
module.exports = {
    listarUsuarios,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario,
    login,
    validarToken,
    perfil,
    dashboard
};