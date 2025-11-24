import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Marca } from 'src/app/modelo/component/marca';
import { MarcaService } from 'src/app/servicio/component/marca.service';

@Component({
  selector: 'app-cmb-marca',
  templateUrl: './cmb-marca.component.html',
  styleUrls: ['./cmb-marca.component.css']
})
export class CmbMarcaComponent {

 @Output() select = new EventEmitter<Marca>()


  items: Marca[];
  item: Marca;

  public entity = "Categoria"

  constructor(private wsdl: MarcaService) {
    this.item = new Marca();
    this.items = [];
  }

  ngOnInit() {
    this.lista();
  }

  onChange(item: Marca) {
    this.select.emit(item);
  }

  @Input()
  set dibujar(item: Marca) {
    if (item != undefined) {
      this.item = item;
    } else {
      this.item = new Marca();
    }
  }

  compareFn(c1: Marca, c2: Marca): boolean {
    return c1 && c2 ? c1.nombre === c2.nombre : c1 === c2;
  }

  /*lista de item*/
  async lista() {
    try {

      let data = await this.wsdl.getCriteria('',1, 500).then();
      const result = JSON.parse(JSON.stringify(data));

      if (result.code == 200) {
        this.items = result.data.docs;
      } else if (result.code == 666) {
        // logout app o refresh token

      } else {
        this.items = [];

      }
    } catch (error) {

    }
  }


}

