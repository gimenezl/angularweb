import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Establecimiento } from 'src/app/modelo/component/establecimiento';
import { EstablecimientoService } from 'src/app/servicio/component/establecimineto.service';

@Component({
  selector: 'app-cmb-establecimiento',
  templateUrl: './cmb-establecimiento.component.html',
  styleUrls: ['./cmb-establecimiento.component.css']
})
export class CmbEstablecimientoComponent {


 @Output() select = new EventEmitter<Establecimiento>()


  items: Establecimiento[];
  item:Establecimiento
;

  public entity = "Establecimiento"

  constructor(private wsdl: EstablecimientoService) {
    this.item = new Establecimiento();
    this.items = [];
  }

  ngOnInit() {
    this.lista();
  }

  onChange(item: Establecimiento) {
    this.select.emit(item);
  }

  @Input()
set dibujar(item: Establecimiento | undefined) {
  if (item != undefined) {
    this.item = item;
  } else {
    this.item = new Establecimiento();
  }
}



    compareFn(c1: Establecimiento, c2: Establecimiento): boolean {
    return c1 && c2 ? c1.CUIT === c2.CUIT : c1 === c2;
  }

  /*lista de item*/
  async lista() {
    try {

      let data = await this.wsdl.getAll().then();
      const result = JSON.parse(JSON.stringify(data));

      if (result.code == 200) {
        this.items = result.data;
      } else if (result.code == 666) {
        // logout app o refresh token

      } else {
        this.items = [];

      }
    } catch (error) {

    }
  }


}




