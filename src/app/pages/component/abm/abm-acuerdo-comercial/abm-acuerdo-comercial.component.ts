import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import * as moment from 'moment';


declare let alertify: any
import { AcuerdoComercial } from 'src/app/modelo/component/acuerdoComercial ';
import { Establecimiento } from 'src/app/modelo/component/establecimiento';
import { Maquina } from 'src/app/modelo/component/maquina';
import { AcuerdoComercialService } from 'src/app/servicio/component/acuerdoComercial.service';

@Component({
  selector: 'app-abm-acuerdo-comercial',
  templateUrl: './abm-acuerdo-comercial.component.html',
  styleUrls: ['./abm-acuerdo-comercial.component.css']
})
export class AbmAcuerdoComercialComponent implements OnInit {
  proccess: boolean = false;
  item: AcuerdoComercial;
  nroAcuerdo: any;

  

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private acuerdoService: AcuerdoComercialService
  ) {
    this.item = new AcuerdoComercial();
  }

  ngOnInit() {
    this.nroAcuerdo = this.route.snapshot.paramMap.get('nroAcuerdo');
    if (this.nroAcuerdo > 0) {
      this.findByNroAcuerdo();
    }
  }

  // Aquí obtenemos el acuerdo por número (si estamos editando)
  async findByNroAcuerdo() {
    try {
      const data = await this.acuerdoService.getAcuerdo(this.nroAcuerdo);
      let res = JSON.parse(JSON.stringify(data));
      console.log(res)
      if (res.code == 200) {
        this.item = res.data;
        this.item.fechaInicio=moment(this.item.fechaInicio).format('YYYY-MM-DD');
          this.item.fechaFin=moment(this.item.fechaFin).format('YYYY-MM-DD');
        alertify.notify('Acuerdo comercial cargado con éxito', 'custom').delay(2);
      }
    } catch (error) {
      alertify.error('Error al cargar acuerdo comercial');
    }
  }

  // Función para manejar las acciones de crear o editar
  async doAction(f: NgForm) {
    if (this.nroAcuerdo !== '0') {
      this.doEdit();
    } else {
      this.doCreate();
    }
  }

  // Editar acuerdo
  async doEdit() {
    try {
      this.proccess = true;
      console.log("envio", this.item)
      const data = await this.acuerdoService.doUpdate(this.nroAcuerdo, this.item);
     let res = JSON.parse(JSON.stringify(data));
      if (res.code == 200) {
        alertify.notify('🔄 Acuerdo comercial actualizado con éxito', 'custom').delay(2);
        this.back();
      } else {
        alertify.error('Error desconocido');
      }
    } catch (error) {
      alertify.error('Error al actualizar el acuerdo comercial');
    } finally {
      this.proccess = false;
    }
  }

  // Crear acuerdo
  async doCreate() {
    try {
      this.proccess = true;
      console.log("acuerdo",this.item)
      this.item.nroMaquina=this.item.maquina?.nroMaquina!
      this.item.cuitEstablecimiento=this.item.establecimiento?.CUIT!
      const data = await this.acuerdoService.doInsert(this.item);
      console.log("respuesta",data)
        let res = JSON.parse(JSON.stringify(data));
      if (res.code == 200) {
        alertify.success('✅ Acuerdo comercial creado con éxito!!!').delay(1);
        this.back();
      } else {
        alertify.error(res?.message || 'Error desconocido');
      }
    } catch (error) {
      alertify.error('Error al crear el acuerdo comercial');
    } finally {
      this.proccess = false;
    }
  }

    encontroMaquina(event: Maquina) {
      if (event.nroMaquina !== undefined) {
        this.item.maquina = event;
        this.item.nroMaquina=this.item.maquina.nroMaquina

        console.log(this.item.maquina)
      }
    }
encontroEstablecimiento(event: Establecimiento) {
      if (event.CUIT !== undefined) {
        this.item.establecimiento = event;
        this.item.cuitEstablecimiento= this.item.establecimiento.CUIT!
      }
    }
  // Función para regresar al listado
  back() {
    this.router.navigate(['dashboard/acuerdo/lst']);
  }
}
