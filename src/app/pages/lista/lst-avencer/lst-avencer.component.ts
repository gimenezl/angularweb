import { Component } from '@angular/core';
import { Router } from '@angular/router';
import * as moment from 'moment';
import { AcuerdoComercialService } from 'src/app/servicio/component/acuerdoComercial.service';
declare let alertify: any
@Component({
  selector: 'app-lst-avencer',
  templateUrl: './lst-avencer.component.html',
  styleUrls: ['./lst-avencer.component.css']
})
export class LstAVencerComponent {
itemsProximos: any[] = [];
filtroDias: number | null = null;
loading = false;

constructor(private wsdl: AcuerdoComercialService, private router: Router) { }

ngOnInit() {
  this.cargarProximos();
}

async cargarProximos() {
  this.loading = true;

  try {
    let data;

    if (this.filtroDias == null || this.filtroDias === undefined) {
      data = await this.wsdl.getProximosAVencer().then();
    } else {
      data = await this.wsdl.getProximosAVencer(this.filtroDias).then();
    }

    const resp = JSON.parse(JSON.stringify(data));
console.log(resp)
    if (resp.code === 200) {
      this.itemsProximos = resp.data;
    }

  } catch (e) {
    alertify.error("Error cargando vencimientos");
  }

  this.loading = false;
}

buscarPorDias() {
  this.cargarProximos();
}

limpiarFiltro() {
  this.filtroDias = null;
  this.cargarProximos();
}
 fecha(fecha:any){
    return moment(fecha).format('DD-MM-YYYY')
  }
}
