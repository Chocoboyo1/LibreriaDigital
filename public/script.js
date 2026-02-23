const lista = document.getElementById("listaLibros");

// Obtener libros
async function obtenerLibros() {
    const res = await fetch("/api/libros");
    const libros = await res.json();

    lista.innerHTML = "";

    libros.forEach(libro => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span>
                <strong>${libro.titulo}</strong> - ${libro.autor}
            </span>
            <div>
                <button onclick="editarLibro(${libro.id}, '${libro.titulo}', '${libro.autor}')">Editar</button>
                <button onclick="eliminarLibro(${libro.id})">Eliminar</button>
            </div>
        `;

        lista.appendChild(li);
    });
}

// Agregar libro
async function agregarLibro() {
    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;

    await fetch("/api/libros", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ titulo, autor })
    });

    obtenerLibros();
}

// Eliminar libro
async function eliminarLibro(id) {
    await fetch(`/api/libros/${id}`, {
        method: "DELETE"
    });

    obtenerLibros();
}

// Editar libro
async function editarLibro(id, tituloActual, autorActual) {
    const nuevoTitulo = prompt("Nuevo título:", tituloActual);
    const nuevoAutor = prompt("Nuevo autor:", autorActual);

    if (nuevoTitulo && nuevoAutor) {
        await fetch(`/api/libros/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                titulo: nuevoTitulo,
                autor: nuevoAutor
            })
        });

        obtenerLibros();
    }
}

// Cargar al iniciar
obtenerLibros();