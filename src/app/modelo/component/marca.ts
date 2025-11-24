export class Marca{
    nombre:string | undefined
    descripcion:any
    tipoMarca:string | undefined
    //CONSTRAINT CHK_tipo_marca_marca CHECK (tipo_marca IN ('veh�culo', 'm�quina'))
}