// ===============================
// INTERFACES
// ===============================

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


// ===============================
// CLASE BIBLIOTECA
// ===============================

class Biblioteca {

    // Encapsulamiento
    private libros: Libro[] = [];
    private usuarios: Usuario[] = [];
    private prestamos: Prestamo[] = [];

    // ===========================
    // AGREGAR LIBRO
    // ===========================

    agregarLibro(libro: Libro): void {
        this.libros.push(libro);
        console.log(`Libro agregado: ${libro.titulo}`);
    }

    // ===========================
    // REGISTRAR USUARIO
    // ===========================

    registrarUsuario(usuario: Usuario): void {
        this.usuarios.push(usuario);
        console.log(`Usuario registrado: ${usuario.nombre}`);
    }

    // ===========================
    // MOSTRAR LIBROS
    // ===========================

    mostrarLibros(): void {
        console.log("\n=== LISTA DE LIBROS ===");

        this.libros.forEach(libro => {
            console.log(
                `${libro.id} - ${libro.titulo} | Disponible: ${libro.disponible}`
            );
        });
    }

    // ===========================
    // REALIZAR PRÉSTAMO
    // ===========================

    realizarPrestamo(
        idPrestamo: number,
        libroId: number,
        usuarioId: number
    ): void {

        let libro = this.libros.find(l => l.id === libroId);

        if (!libro) {
            console.log("Libro no encontrado");
            return;
        }

        if (!libro.disponible) {
            console.log("El libro no está disponible");
            return;
        }

        let nuevoPrestamo: Prestamo = {
            id: idPrestamo,
            libroId: libroId,
            usuarioId: usuarioId,
            fechaPrestamo: new Date().toLocaleDateString(),
            fechaDevolucion: null
        };

        this.prestamos.push(nuevoPrestamo);

        libro.disponible = false;

        console.log("Préstamo realizado correctamente");
    }

    // ===========================
    // DEVOLVER LIBRO
    // ===========================

    devolverLibro(libroId: number): void {

        let prestamo = this.prestamos.find(
            p => p.libroId === libroId && p.fechaDevolucion === null
        );

        if (!prestamo) {
            console.log("No existe préstamo activo");
            return;
        }

        prestamo.fechaDevolucion = new Date().toLocaleDateString();

        let libro = this.libros.find(l => l.id === libroId);

        if (libro) {
            libro.disponible = true;
        }

        console.log("Libro devuelto correctamente");
    }

    // ===========================
    // MOSTRAR PRÉSTAMOS
    // ===========================

    mostrarPrestamos(): void {

        console.log("\n=== LISTA DE PRÉSTAMOS ===");

        this.prestamos.forEach(prestamo => {

            console.log(
                `Préstamo ID: ${prestamo.id} | Libro: ${prestamo.libroId} | Usuario: ${prestamo.usuarioId} | Devuelto: ${prestamo.fechaDevolucion}`
            );

        });
    }

}


// ===============================
// PRUEBAS DEL SISTEMA
// ===============================

const biblioteca = new Biblioteca();


// AGREGAR LIBROS

biblioteca.agregarLibro({
    id: 1,
    titulo: "El Principito",
    autor: "Antoine de Saint-Exupéry",
    categoria: "Novela",
    disponible: true
});

biblioteca.agregarLibro({
    id: 2,
    titulo: "Cien Años de Soledad",
    autor: "Gabriel García Márquez",
    categoria: "Literatura",
    disponible: true
});


// REGISTRAR USUARIOS

biblioteca.registrarUsuario({
    id: 1,
    nombre: "Andrés",
    correo: "andres@gmail.com",
    telefono: "0999999999"
});

biblioteca.registrarUsuario({
    id: 2,
    nombre: "María",
    correo: "maria@gmail.com",
    telefono: "0888888888"
});


// MOSTRAR LIBROS

biblioteca.mostrarLibros();


// REALIZAR PRÉSTAMO

biblioteca.realizarPrestamo(1, 1, 1);


// MOSTRAR LIBROS ACTUALIZADOS

biblioteca.mostrarLibros();


// MOSTRAR PRÉSTAMOS

biblioteca.mostrarPrestamos();


// DEVOLVER LIBRO

biblioteca.devolverLibro(1);


// MOSTRAR LIBROS FINALES

biblioteca.mostrarLibros();