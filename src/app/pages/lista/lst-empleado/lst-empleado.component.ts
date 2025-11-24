import { Component, ViewChild } from '@angular/core';
import { Empleado } from 'src/app/modelo/component/empleado';
import { FilEmpleadoComponent } from '../../component/filtro/fil-empleado/fil-empleado.component';
import { EmpleadoService } from 'src/app/servicio/component/empleado.service';
import { Router } from '@angular/router';
import * as moment from 'moment';
declare let alertify: any
@Component({
  selector: 'app-lst-empleado',
  templateUrl: './lst-empleado.component.html',
  styleUrls: ['./lst-empleado.component.css']
})
export class LstEmpleadoComponent {


  @ViewChild(FilEmpleadoComponent, { static: true }) fil!: FilEmpleadoComponent;


  entity = 'empleado';

  items: Empleado[];
  item: Empleado;


  constructor(private wsdl: EmpleadoService, private router: Router,
  ) {
    this.item = new Empleado();
    this.items = [];

  }

  ngOnInit() {

  }

  
  preDelete(item: Empleado) {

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

      const data = await this.wsdl.doDelet(this.item.legajo).then();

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
  doFound(event: Empleado[]) {
    this.items = event;



  }

  linkear(legajo?: any) {

    this.router.navigateByUrl('dashboard/empleado/abm/' + legajo);
  }
asignarTecnico(legajo?: any){

}
asignarRepartidor(legajo?: any){

}
  fecha(fecha:any){
    return moment(fecha).format('DD-MM-YYYY')
  }
}







