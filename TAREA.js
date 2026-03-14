/**
 * CLASE BASE: Libro
 * Contiene los atributos y métodos generales que compartirán todas las obras.
 */
class Libro {
    constructor(titulo, autor, id) {
        this.titulo = titulo;
        this.autor = autor;
        this.id = id;
        this.disponible = true;
    }

    // Método de la clase base que será reutilizado
    obtenerResumen() {
        return `${this.titulo} escrito por ${this.autor} (ID: ${this.id})`;
    }

    prestar() {
        this.disponible = false;
        console.log(`El item "${this.titulo}" ha sido prestado.`);
    }
}

/**
 * CLASE DERIVADA: LibroDigital
 * Hereda de Libro y añade atributos específicos como formato y tamaño.
 */
class LibroDigital extends Libro {
    constructor(titulo, autor, id, formato, tamañoMB) {
        // Llamada al constructor de la clase base
        super(titulo, autor, id); 
        this.formato = formato; // Atributo exclusivo (e.g., PDF, EPUB)
        this.tamañoMB = tamañoMB;
    }

    // Sobrescritura de método (Polimorfismo)
    obtenerResumen() {
        return `${super.obtenerResumen()} [Formato: ${this.formato}, Peso: ${this.tamañoMB}MB]`;
    }

    // Método exclusivo de la subclase
    descargar() {
        console.log(`Descargando ${this.titulo} en formato ${this.formato}...`);
    }
}

/**
 * CLASE DERIVADA: Revista
 * Hereda de Libro pero añade el número de edición.
 */
class Revista extends Libro {
    constructor(titulo, autor, id, numeroEdicion) {
        super(titulo, autor, id);
        this.numeroEdicion = numeroEdicion;
    }

    // Método exclusivo para revistas
    consultarEdicion() {
        return `Esta es la edición número ${this.numeroEdicion} de ${this.titulo}.`;
    }
}
// Instanciando las subclases
const miEbook = new LibroDigital("Estructuras de Datos", "C. S. Lewis", "DS-101", "PDF", 15);
const miRevista = new Revista("IEEE Software", "Varios Autores", "REV-50", 12);

// Prueba de métodos heredados y exclusivos
console.log(miEbook.obtenerResumen()); // Usa método sobrescrito
miEbook.prestar();                     // Usa método heredado de la base
miEbook.descargar();                   // Usa método exclusivo

console.log(miRevista.obtenerResumen()); // Usa método de la base
console.log(miRevista.consultarEdicion()); // Usa método exclusivo