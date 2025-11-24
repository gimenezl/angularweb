import { Modelo } from "./modelo";

export class Maquina {
  nroMaquina!: number;

  // Claves foráneas
  nombreModelo?: string;
  nombreMarca?: string;

  // Relación opcional con el Modelo completo
  modelo?: Modelo;

  // Datos propios de la máquina
  descripcion?: string;
 estadoOperativo:string= "En Depósito"

  constructor() {
    this.modelo = new Modelo();
  }
}
