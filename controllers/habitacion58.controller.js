const habitaciones = require('../habitaciones.json');

// Controlador para mostrar todas las habitaciones
exports.index = (req, res) => {
    res.render('indexXX', { habitaciones: habitaciones });
};

// Controlador para mostrar el formulario de creación
exports.createForm = (req, res) => {
    res.render('createXX');
};

// Controlador para crear una nueva habitación
exports.create = (req, res) => {
    const nuevaHabitacion = {
        id: (habitaciones.length + 1).toString(),
        noHabitacion: req.body.noHabitacion
    };
    habitaciones.push(nuevaHabitacion);
    res.redirect('/habitaciones'); // Redirige a la lista de habitaciones
};

// Controlador para mostrar una habitación específica
exports.show = (req, res) => {
    const habitacionId = req.params.id;
    const habitacion = habitaciones.find(h => h.id === habitacionId);

    if (habitacion) {
        res.render('showXX', { habitacion: habitacion });
    } else {
        res.status(404).send('Habitación no encontrada.');
    }
};