const express = require('express');
const router = express.Router();
const habitacionController = require('../controllers/habitacionXX.controller.js');

// Ruta para ver todas las habitaciones
router.get('/', habitacionController.index);

// Ruta para mostrar el formulario de creación
router.get('/create', habitacionController.createForm);

// Ruta para procesar el formulario y crear una habitación
router.post('/create', habitacionController.create);

// Ruta para ver una habitación específica por su ID
router.get('/:id', habitacionController.show);

module.exports = router;