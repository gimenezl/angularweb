import { Maquina } from "./maquina";  // Importar si usas Maquina
import { Establecimiento } from "./establecimiento";  // Importar el modelo de Establecimiento

export class AcuerdoComercial {
  nroAcuerdo!: number;
  nroMaquina!: number;
  cuitEstablecimiento!: string;
  fechaInicio!: any;
  fechaFin?: any;
  tipoCondicionComercial!: string;
  valorCondicionComercial!: number;

  // Relaciones opcionales
  maquina?: Maquina;  // Relación con el modelo de Maquina
  establecimiento?: Establecimiento;  // Relación con el modelo de Establecimiento

  constructor() {
    this.maquina = new Maquina();  // Inicializar Maquina si es necesario
    this.establecimiento = new Establecimiento();  // Inicializar Establecimiento si es necesario
  }
}
