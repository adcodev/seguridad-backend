const express = require('express');
const { body, validationResult } = require('express-validator');
const { validarTokenCsrf } = require('../middlewares/csrf-demo');

const router = express.Router();

const comentarios = [];

router.get('/', (req, res) => {
    res.json({
        total: comentarios.length,
        comentarios
    });
})


router.post('/', validarTokenCsrf, [
    body('nombre')
    .trim()
    .escape()
    .isLength({min: 5, max: 10})
    .withMessage('El nombre debe tener entre 3 y 50 carácteres'),
    body('comentario')
    .trim()
    .escape()
    .isLength({min: 5, max: 300})
    .withMessage('El comentario debe tener entre 5 y 300 carácteres')
], (req, res) => {
    const errores = validationResult(req);

    if(!errores.isEmpty()){
        return res.status(400).json({
            mensaje: 'Datos invalidos',
            'errors': errores.array()
        });
    }
    const nuevoComentario = {
        id: Date.now(),
        nombre: req.body.nombre,
        comentario:req.body.comentario,
        fecha: new Date().toISOString()
    }

    comentarios.push(nuevoComentario);

    res.status(201).json({
        mensaje: 'Comentario guardado con éxito',
        comentario: nuevoComentario
    });
});

module.exports = router;
