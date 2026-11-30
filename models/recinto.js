class recinto {
    nombre;
    direccion;
    localidad;
    aforoMaximo;

    constructor(nombre, direccion, localidad, aforoMaximo) {
        if (nombre != null && nombre.length >= 5) {
            this.nombre = nombre;
        } else {
            this.nombre = "";
        }
        if (direccion != null && direccion.length >= 10) {
            this.direccion = direccion;
        } else {
            this.direccion = "";
        }
        if (localidad != null && localidad.length >= 3) {
            this.localidad = localidad;
        } else {
            this.localidad = "";
        }
        this.aforoMaximo = aforoMaximo;
    }
}