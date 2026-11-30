class evento {
    nombre;
    fecha;

    entradas;
    recinto;

    constructor(nombre, fecha) {
        if (nombre != null && nombre.length >= 5) {
            this.nombre = nombre;
        } else {
            this.nombre = "";
        }
        if (fecha != null && fecha != "") {
            this.fecha = fecha;
        } else {
            this.fecha = "";
        }
    }
}

class entrada {
    tipo;
    precio;
    disponibles;

    constructor(tipo, precio, disponibles) {
        if (tipo != null && tipo.length >= 3) {
            this.tipo = tipo;
        } else {
            this.tipo = "";
        }
        if (precio != null && precio >= 0) {
            this.precio = precio;
        } else {
            this.precio = 0;
        }
        if (disponibles != null && disponibles >= 0) {
            this.disponibles = disponibles;
        } else {
            this.disponibles = 0;
        }
    }
}