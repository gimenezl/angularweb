import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Establecimiento } from 'src/app/modelo/component/establecimiento';
import { EstablecimientoService } from 'src/app/servicio/component/establecimineto.service';


declare let alertify: any;
@Component({
  selector: 'app-abm-establecimiento',
  templateUrl: './abm-establecimiento.component.html',
  styleUrls: ['./abm-establecimiento.component.css']
})

export class AbmEstablecimientoComponent {

  proccess: boolean = false;
  private cuitParam: any;
  item: Establecimiento;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private wsdl: EstablecimientoService
  ) {
    this.item = new Establecimiento();
  }

  ngOnInit() {
    this.cuitParam = this.route.snapshot.paramMap.get('cuit');
    if(this.cuitParam != '0'){
      this.findByCuit();
    }
  }

  async findByCuit() {
    try {
      let data = await this.wsdl.getcuit(this.cuitParam);
      let res = JSON.parse(JSON.stringify(data));
      if (res.code == 200) {
        this.item = res.data;
        alertify.notify('Datos recuperados para actualizar', 'custom').delay(2);
      }
    } catch (error) {
      console.error(error);
    }
  }

  doAction(f: NgForm) {
    if(this.cuitParam != "0") {
      this.doEdit();
    } else {
      this.doCreate();
    }
  }

  async doEdit() {
    try {
      this.proccess = true;
      const result: any = await this.wsdl.doUpdate(this.cuitParam, this.item);

      if (result?.code === 200) {
        alertify.notify('🔄 Establecimiento actualizado con éxito', 'custom').delay(2);
        this.back();
      } else {
        alertify.error(result?.message || 'Error desconocido');
      }
    } catch (error) {
      console.error('Error al actualizar establecimiento:', error);
      alertify.error('Error al conectar con el servidor');
    } finally {
      this.proccess = false;
    }
  }

  async doCreate() {
    try {
      this.proccess = true;
      const result: any = await this.wsdl.doInsert(this.item);

      if (result?.code === 200) {
        alertify.success('✅ Establecimiento creado con éxito').delay(1);
        this.back();
      } else {
        alertify.error(result?.message || 'Error desconocido');
      }
    } catch (error) {
      console.error('Error al crear establecimiento:', error);
      alertify.error('Error al conectar con el servidor');
    } finally {
      this.proccess = false;
    }
  }

  back() {
    this.router.navigate(['dashboard/establecimiento/lst']);
  }
}
