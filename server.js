const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));

//BASE DE DATOS (en memoria)
let libros = [
    { id: 1, titulo: 'El Gran Gatsby', autor: 'F. Scott Fitzgerald' },
    { id: 2, titulo: 'Cien Años de Soledad', autor: 'Gabriel García Márquez' },
    { id: 3, titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes' }
];

//Operacion     GET - Obtener todos los libros

app.get('/api/libros', (req, res) => {
    res.json(libros);
});

//operacion post - agregar un nuevo libro
app.post('/api/libros', (req, res) => {
    const nuevoLibro = {
        id: libros.length + 1,
        titulo: req.body.titulo,
        autor: req.body.autor
    };
    libros.push(nuevoLibro);
    res.status(201).json(nuevoLibro);
});

//operacion put - actualizar un libro existente 

app.put('/api/libros/:id', (req, res) => {
    const libroId = parseInt(req.params.id);
    const libro = libros.find(b => b.id === libroId);
    if (libro) {
        libro.titulo = req.body.titulo || libro.titulo;
        libro.autor = req.body.autor || libro.autor;
        res.json(libro);
    }
    else {      res.status(404).json({ message: 'Libro no encontrado' });
    }
});

//operacion delete - eliminar un libro  

app.delete('/api/libros/:id', (req, res) => {
    const libroId = parseInt(req.params.id);
    const index = libros.findIndex(b => b.id === libroId);

    if (index !== -1) {
        const libroEliminado = libros.splice(index, 1);
        res.json(libroEliminado[0]);
    } else {
        res.status(404).json({ message: 'Libro no encontrado' });
    }   
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});     