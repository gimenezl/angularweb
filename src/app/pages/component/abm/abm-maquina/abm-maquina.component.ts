import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { Maquina } from 'src/app/modelo/component/maquina';
import { Marca } from 'src/app/modelo/component/marca';
import { Modelo } from 'src/app/modelo/component/modelo';
import { MaquinaService } from 'src/app/servicio/component/maquina.service';
import { MarcaService } from 'src/app/servicio/component/marca.service';
import { ModeloService } from 'src/app/servicio/component/modelo.service';

declare var alertify: any;

@Component({
  selector: 'app-abm-maquina',
  templateUrl: './abm-maquina.component.html',
  styleUrls: ['./abm-maquina.component.css']
})
export class AbmMaquinaComponent implements OnInit {

  item: Maquina;

  nombre: string | null = null;
  proccess: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private wsdl: MaquinaService,

  ) {
    this.item = new Maquina();
   
  }

  ngOnInit() {
    this.nombre = this.route.snapshot.paramMap.get('nroMaquina');
 
    if (this.nombre && this.nombre !== '0') {
      this.findID();
    }
  }



  async findID() {
    try {
      const data: any = await this.wsdl.get(this.nombre!);
      if (data.code === 200) {
        this.item = data.data;
       
        alertify.notify('Se recuperaron los datos con éxito para actualizar', 'custom').delay(2);
      }
    } catch (error) {
      console.error('Error al recuperar máquina:', error);
    }
  }


    doAction(f: NgForm) {
    if (this.nombre != '0') {
      this.doEdit();
    } else {
      console.log("crear")
      this.doCreate();
    }
  }

  async doEdit() {
    try {
      this.proccess = true;
      const result: any = await this.wsdl.doUpdate(this.nombre!, this.item);
      if (result?.code === 200) {
        alertify.notify('🔄 Máquina actualizada con éxito', 'custom').delay(2);
        this.back();
      } else alertify.error(result?.message || 'Error desconocido');
    } catch (error) {
      console.error('Error al actualizar máquina:', error);
      alertify.error('Error al conectar con el servidor');
    } finally {
      this.proccess = false;
    }
  }

  async doCreate() {
    try {
      this.proccess = true;
      console.log("angular",this.item)
      // Copiar datos del modelo al objeto raíz
    if (this.item.modelo) {
      this.item.nombreModelo = this.item.modelo.nombreModelo;
    
    }
      const result: any = await this.wsdl.doInsert(this.item);
      console.log(result)
      if (result?.code === 200) {
        alertify.success('✅ Máquina creada con éxito').delay(1);
        this.back();
      } else alertify.error(result?.message || 'Error desconocido');
    } catch (error) {
      console.error('Error al crear máquina:', error);
      alertify.error('Error al conectar con el servidor');
    } finally {
      this.proccess = false;
    }
  }



  seleccionModelo(event: Modelo) {
    if (event) this.item.modelo = event;
  }

  back() {
    this.router.navigate(['dashboard/maquina/lst']);
  }
}
