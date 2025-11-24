import { Empleado } from './empleado';

export class Repositor {
    empleado: Empleado;
    areaResponsable: string | undefined;

    constructor() {
        this.empleado = new Empleado(); // Composición: tenemos un empleado dentro de Repositor
        this.areaResponsable = '';
    }
}