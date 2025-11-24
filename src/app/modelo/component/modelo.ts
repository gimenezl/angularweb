import { Marca } from './marca';

export class Modelo {
    nombreModelo: string | undefined;
    fechaFabricacion: any
    tipoModelo: string | undefined;
    marca: Marca

    constructor()
    {
        this.marca=new Marca()
    }
}
