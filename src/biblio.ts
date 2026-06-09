// Interfaces

interface Libro {
    id: number;
    titulo: string;
    autor: string;
    categoria: string;
    disponible: boolean;
}

interface Usuario {
    id: number;
    nombre: string;
    correo: string;
    telefono: string;
}

interface Prestamo {
    id: number;
    libroId: number;
    usuarioId: number;
    fechaPrestamo: string;
    fechaDevolucion: string | null;
}

// Clase Biblioteca

class Biblioteca {

    private libros: Libro[] = [];
    private usuarios: Usuario[] = [];
    private prestamos: Prestamo[] = [];

    agregarLibro(libro: Libro) {
        this.libros.push(libro);
    }

    agregarUsuario(usuario: Usuario) {
        this.usuarios.push(usuario);
    }

    prestarLibro(prestamo: Prestamo) {
        const libro = this.libros.find(l => l.id === prestamo.libroId);

        if (libro && libro.disponible) {
            libro.disponible = false;
            this.prestamos.push(prestamo);
            console.log("Libro prestado");
        } else {
            console.log("Libro no disponible");
        }
    }

    devolverLibro(libroId: number) {
        const libro = this.libros.find(l => l.id === libroId);

        if (libro) {
            libro.disponible = true;
            console.log("Libro devuelto");
        }
    }

    buscarLibroPorTitulo(titulo: string) {
        console.log(
            this.libros.filter(l => l.titulo.includes(titulo))
        );
    }

    buscarLibroPorAutor(autor: string) {
        console.log(
            this.libros.filter(l => l.autor.includes(autor))
        );
    }

    buscarUsuarioPorNombre(nombre: string) {
        console.log(
            this.usuarios.filter(u => u.nombre.includes(nombre))
        );
    }

    listarPrestamosActivos() {
        console.log(
            this.prestamos.filter(p => p.fechaDevolucion === null)
        );
    }
}

// Prueba

const biblioteca = new Biblioteca();

biblioteca.agregarLibro({
    id: 1,
    titulo: "El Principito",
    autor: "Antoine",
    categoria: "Novela",
    disponible: true
});

biblioteca.agregarUsuario({
    id: 1,
    nombre: "Andrés",
    correo: "andres@gmail.com",
    telefono: "0999999999"
});

biblioteca.prestarLibro({
    id: 1,
    libroId: 1,
    usuarioId: 1,
    fechaPrestamo: "08/06/2026",
    fechaDevolucion: null
});

biblioteca.buscarLibroPorTitulo("Principito");
biblioteca.buscarUsuarioPorNombre("Andrés");
biblioteca.listarPrestamosActivos();