import { Component, EventEmitter, Input, Output } from '@angular/core';
import * as moment from 'moment';
import { Maquina } from 'src/app/modelo/component/maquina';
import { MaquinaService } from 'src/app/servicio/component/maquina.service';

@Component({
  selector: 'app-cmb-maquina',
  templateUrl: './cmb-maquina.component.html',
  styleUrls: ['./cmb-maquina.component.css']
})
export class CmbMaquinaComponent {


 @Output() select = new EventEmitter<Maquina>()



  items: Maquina[];
  item:Maquina
;

  public entity = "maquina"

  constructor(private wsdl: MaquinaService) {
    this.item = new Maquina();
    this.items = [];
  }

  ngOnInit() {
    this.lista();
  }

  onChange(item: Maquina) {
    this.select.emit(item);
  }

  @Input()
set dibujar(item: Maquina | undefined) {
  if (item != undefined) {
    this.item = item;
  } else {
    this.item = new Maquina();
  }
}



    compareFn(c1: Maquina, c2: Maquina): boolean {
    return c1 && c2 ? c1.nroMaquina === c2.nroMaquina : c1 === c2;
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



