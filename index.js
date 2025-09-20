// index.js

const express = require('express');
const app = express();
const port = 3000;

// Reemplaza "XX" con los últimos dos dígitos de tu carnet
const habitacionesRouter = require('./routes/habitacionXX.router.js'); 

// Configuración para usar EJS como motor de vistas
app.set('view engine', 'ejs');
app.set('views', './views'); // Asegúrate de que esta ruta sea correcta

// Middleware para procesar datos de formularios
app.use(express.urlencoded({ extended: true }));

// Archivo JSON para simular la base de datos de habitaciones
const habitaciones = require('./habitaciones.json');

// Usar el router de habitaciones
app.use('/habitaciones', habitacionesRouter);

// Ruta principal
app.get('/', (req, res) => {
    res.send('Bienvenido al gestor de habitaciones de hotel.');
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});