import { Component, ViewChild } from '@angular/core';
import { FilEstablecimientoComponent } from '../../component/filtro/fil-establecimiento/fil-establecimiento.component';
import { Establecimiento } from 'src/app/modelo/component/establecimiento';
import { EstablecimientoService } from 'src/app/servicio/component/establecimineto.service';
import { Router } from '@angular/router';
declare let alertify: any
@Component({
  selector: 'app-lst-establecimiento',
  templateUrl: './lst-establecimiento.component.html',
  styleUrls: ['./lst-establecimiento.component.css']
})
export class LstEstablecimientoComponent {


  @ViewChild(FilEstablecimientoComponent, { static: true }) fil!: FilEstablecimientoComponent;


  entity = 'establecimiento';

  items: Establecimiento[];
  item: Establecimiento;


  constructor(private wsdl: EstablecimientoService, private router: Router,
  ) {
    this.item = new Establecimiento();
    this.items = [];

  }

  ngOnInit() {

  }

  
  preDelete(item: Establecimiento) {

    this.item = item;

    alertify.confirm(
      'Mensaje de confirmación',
      '¿Está seguro de eliminar ?',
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

      const data = await this.wsdl.doDelet(this.item.CUIT!).then();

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
  doFound(event: Establecimiento[]) {
    this.items = event;



  }

  linkear(cuit?: any) {

    this.router.navigateByUrl('dashboard/establecimiento/abm/' + cuit);
  }

}







