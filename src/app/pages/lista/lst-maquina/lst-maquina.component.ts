import { Component, ViewChild } from '@angular/core';
import { FilMaquinaComponent } from '../../component/filtro/fil-maquina/fil-maquina.component';
import { Maquina } from 'src/app/modelo/component/maquina';
import { MaquinaService } from 'src/app/servicio/component/maquina.service';
import { Router } from '@angular/router';
import * as moment from 'moment';
declare let alertify: any
@Component({
  selector: 'app-lst-maquina',
  templateUrl: './lst-maquina.component.html',
  styleUrls: ['./lst-maquina.component.css']
})
export class LstMaquinaComponent {



  @ViewChild(FilMaquinaComponent, { static: true }) fil!: FilMaquinaComponent;

estadoOperacion: string | null = null;
ubicacion: any = null;
nroMaquinaSeleccionada: number | null = null;

  entity = 'maquina';

  items: Maquina[];
  item: Maquina;


  constructor(private wsdl: MaquinaService, private router: Router,
  ) {
    this.item = new Maquina();
    this.items = [];

  }

  ngOnInit() {

  }

  
  preDelete(item: Maquina) {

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

      const data = await this.wsdl.doDelete(this.item.nroMaquina).then();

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
  doFound(event: Maquina[]) {
    this.items = event;

  }
async verMapa(nro: number) {
  try {

    const data = await this.wsdl.getEstadoUbicacion(nro).then();
    const response = JSON.parse(JSON.stringify(data));

    if (response.code === 200) {
      
      this.nroMaquinaSeleccionada = response.data.nro_maquina;
      this.estadoOperacion = response.data.estado_operativo;
      this.ubicacion = response.data.ubicacion; // puede venir null

      // Abrir modal
      const modal = document.getElementById('modalMapa');
      if (modal) {
        const bootstrapModal = new (window as any).bootstrap.Modal(modal);
        bootstrapModal.show();
      }

    } else {
      alertify.error("❌ No se pudo obtener la ubicación");
    }

  } catch (error) {
    alertify.error("❌ Error al consultar la máquina");
  }
}


  linkear(nroMaquina?: any) {

    this.router.navigateByUrl('dashboard/maquina/abm/' + nroMaquina);
  }
 fecha(fecha:any){
    return moment(fecha).format('DD-MM-YYYY')
  }
}







