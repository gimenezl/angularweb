import { Component, ViewChild } from '@angular/core';
import { FilAcuerdoComercialComponent } from '../../component/filtro/fil-acuerdo-comercial/fil-acuerdo-comercial.component';
import { AcuerdoComercial } from 'src/app/modelo/component/acuerdoComercial ';
import { AcuerdoComercialService } from 'src/app/servicio/component/acuerdoComercial.service';
import { Router } from '@angular/router';
import * as moment from 'moment';
declare let alertify: any
@Component({
  selector: 'app-lst-acuerdo-comercial',
  templateUrl: './lst-acuerdo-comercial.component.html',
  styleUrls: ['./lst-acuerdo-comercial.component.css']
})
export class LstAcuerdoComercialComponent {


  @ViewChild(FilAcuerdoComercialComponent, { static: true }) fil!: FilAcuerdoComercialComponent;


  entity = 'acuerdo';

  items: AcuerdoComercial[];
  item: AcuerdoComercial;


  constructor(private wsdl: AcuerdoComercialService, private router: Router,
  ) {
    this.item = new AcuerdoComercial();
    this.items = [];

  }

  ngOnInit() {

  }

  
  preDelete(item: AcuerdoComercial) {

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

      const data = await this.wsdl.doDelet(this.item.nroAcuerdo).then();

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
  doFound(event: AcuerdoComercial[]) {
    this.items = event;



  }

  linkear(nroAcuerdo?: any) {

    this.router.navigateByUrl('dashboard/acuerdo/abm/' + nroAcuerdo);
  }


 fecha(fecha:any){
    return moment(fecha).format('DD-MM-YYYY')
  }

}








