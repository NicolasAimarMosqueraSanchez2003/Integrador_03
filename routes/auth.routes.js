const express = require('express');
const router = express.Router();
const Usuario = require('../models/usuario.model');

// Mostrar formulario de registro
router.get('/registro', (req, res) => {
    res.render('registro');
});

// Procesar registro
router.post('/registro', async (req, res) => {
    try {
        const { nombre, email, password } = req.body;
        const usuarioExistente = await Usuario.findOne({ email });
        if (usuarioExistente) return res.send('Usuario ya existe');
    
        const nuevoUsuario = new Usuario({ nombre, email, password });
        await nuevoUsuario.save();
        res.redirect('/login');
    } catch (error) {
        console.error(error);
        res.send('Error al registrar usuario');
    }
});

// Mostrar formulario de login
router.get('/login', (req, res) => {
    res.render('login');
});

// Procesar login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const usuario = await Usuario.findOne({ email });
        if (!usuario) return res.send('Usuario no encontrado');
    
        const passwordCorrecta = await usuario.compararPassword(password);
        if (!passwordCorrecta) return res.send('Contraseña incorrecta');

        // Guardar en sesión
        req.session.usuarioId = usuario._id;
        req.session.usuarioNombre = usuario.nombre;
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.send('Error al iniciar sesión');
    }
});

// Logout
router.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) return res.send('Error al cerrar sesión');
        res.redirect('/');
    });
});

module.exports = router;
