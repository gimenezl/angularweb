import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { Empleado } from 'src/app/modelo/component/empleado';
import { EmpleadoService } from 'src/app/servicio/component/empleado.service';
declare let alertify: any;

@Component({
  selector: 'app-abm-empleado',
  templateUrl: './abm-empleado.component.html',
  styleUrls: ['./abm-empleado.component.css']
})
export class AbmEmpleadoComponent {

  /*
   * control de operaciones a realizar
   */
  proccess: Boolean = false;
   legajo: any;
  item: Empleado;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private wsdl: EmpleadoService
  ) {
    this.item = new Empleado();
  }

  ngOnInit() {
    this.legajo = this.route.snapshot.paramMap.get('legajo');
    if (this.legajo > 0) {
      this.findID();
    }
  }

  // Buscar un empleado por legajo para edición
  async findID() {
    try {
      let data = await this.wsdl.getEmpleado(this.legajo).then();
      let res = JSON.parse(JSON.stringify(data));
      if (res.code == 200) {
        this.item = res.data; // Cargar los datos del empleado para actualización
        this.item.fechaIngreso=moment(this.item.fechaIngreso).format('YYYY-MM-DD')
        alertify.notify('Empleado encontrado, listos para editar', 'custom').delay(2);
      }
    } catch (error) {
      console.error('Error al obtener datos del empleado:', error);
      alertify.error('Error al obtener datos del empleado');
    }
  }

  // Acción de alta o edición de empleado
  doAction(f: NgForm) {
    if (this.legajo != '0') {
      this.doEdit();
    } else {
      this.doCreate();
    }
  }

  // Función para actualizar un empleado
  async doEdit() {
    try {
      this.proccess = true;

      const result: any = await this.wsdl.doUpdate(this.legajo, this.item);

      if (result?.code === 200) {
        alertify.notify('Empleado actualizado con éxito', 'custom').delay(2);
        this.back();
      } else if (result?.code === 666) {
        // Logout o refresh token
      } else {
        alertify.error(result?.message || 'Error desconocido');
      }

    } catch (error) {
      console.error('Error al editar empleado:', error);
      alertify.error('Error al conectar con el servidor');
    } finally {
      this.proccess = false;
    }
  }

  // Función para crear un nuevo empleado
  async doCreate() {
    try {
      this.proccess = true;

      const result: any = await this.wsdl.doInsert(this.item);

      if (result?.code === 200) {
        alertify.success('Empleado creado con éxito').delay(1);
        this.back();
      } else if (result?.code === 666) {
        // Logout o refresh token
      } else {
        alertify.error(result?.message || 'Error desconocido');
      }

    } catch (error) {
      console.error('Error al crear empleado:', error);
      alertify.error('Error al conectar con el servidor');
    } finally {
      this.proccess = false;
    }
  }

  // Función para navegar hacia atrás
  back() {
    this.router.navigate(['dashboard/empleado/lst']);
  }

}
