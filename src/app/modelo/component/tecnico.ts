import { Empleado } from './empleado';

export class Tecnico {
    empleado: Empleado;
    especialidad: string | undefined;

    constructor() {
        this.empleado = new Empleado(); // Composición: tenemos un empleado dentro de Tecnico
        this.especialidad = '';
    }
}