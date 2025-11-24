import { Component, EventEmitter, Input, Output } from '@angular/core';
import * as moment from 'moment';
import { Modelo } from 'src/app/modelo/component/modelo';
import { ModeloService } from 'src/app/servicio/component/modelo.service';

@Component({
  selector: 'app-cmb-modelo',
  templateUrl: './cmb-modelo.component.html',
  styleUrls: ['./cmb-modelo.component.css']
})
export class CmbModeloComponent {


 @Output() select = new EventEmitter<Modelo>()


  items: Modelo[];
  item: Modelo;

  public entity = "modelo"

  constructor(private wsdl: ModeloService) {
    this.item = new Modelo();
    this.items = [];
  }

  ngOnInit() {
    this.lista();
  }

  onChange(item: Modelo) {
    this.select.emit(item);
  }

  @Input()
set dibujar(item: Modelo | undefined) {
  if (item != undefined) {
    this.item = item;
  } else {
    this.item = new Modelo();
  }
}



    compareFn(c1: Modelo, c2: Modelo): boolean {
    return c1 && c2 ? c1.nombreModelo === c2.nombreModelo : c1 === c2;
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

 fecha(fecha:any){
    return moment(fecha).format('DD-MM-YYYY')
  }
}


