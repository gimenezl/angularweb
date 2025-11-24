import { Component, ViewChild } from '@angular/core';
import { FilModeloComponent } from '../../component/filtro/fil-modelo/fil-modelo.component';
import { Modelo } from 'src/app/modelo/component/modelo';
import { ModeloService } from 'src/app/servicio/component/modelo.service';
import { Router } from '@angular/router';
declare let alertify: any
@Component({
  selector: 'app-lst-modelo',
  templateUrl: './lst-modelo.component.html',
  styleUrls: ['./lst-modelo.component.css']
})
export class LstModeloComponent {



  @ViewChild(FilModeloComponent, { static: true }) fil!: FilModeloComponent;


  entity = 'Modelo';

  items: Modelo[];
  item: Modelo;


  constructor(private wsdl: ModeloService, private router: Router,
  ) {
    this.item = new Modelo();
    this.items = [];

  }

  ngOnInit() {

  }

  
  preDelete(item: Modelo) {

    this.item = item;

    alertify.confirm(
      'Mensaje de confirmación',
      '¿Está seguro de eliminar esta categoria?',
      () => {
        // ✅ Confirmado: borrar datos y redirigir
       this.delete()
      },
      () => {
        //  Cancelado
        alertify.error('❌ Cancelado');
      }
    );
  }

  async delete() {
    try {

      const data = await this.wsdl.doDelete(this.item.nombreModelo!).then();

      const response = JSON.parse(JSON.stringify(data));

      if (response.code == 200) {
        alertify.success('✅ Se elimino con exito!!!.', 'delay', 1);
        this.fil.list();
      } else {
        //  UturuncoUtils.showToas(result.msg, 'error');
      }
    } catch (error) {
      // UturuncoUtils.showToas('Excepción: ' + error.message, 'error');
    }
    // this.proccess = false;
  }
  doFound(event: Modelo[]) {
    this.items = event;



  }

  linkear(nombre?: any) {

    this.router.navigateByUrl('dashboard/modelo/abm/' + nombre);
  }

}







