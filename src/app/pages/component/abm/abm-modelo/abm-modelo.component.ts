import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { Marca } from 'src/app/modelo/component/marca';
import { Modelo } from 'src/app/modelo/component/modelo';
import { MarcaService } from 'src/app/servicio/component/marca.service';
import { ModeloService } from 'src/app/servicio/component/modelo.service';
declare let alertify: any
@Component({
  selector: 'app-abm-modelo',
  templateUrl: './abm-modelo.component.html',
  styleUrls: ['./abm-modelo.component.css']
})
export class AbmModeloComponent {

item: Modelo 
  marcas: Marca[] 
  nombre: any;
  proccess: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private wsdl: ModeloService,
     private wsdlM: MarcaService
  ) {
    this.item= new Modelo()  
    this.marcas=[]
  }

  ngOnInit() {
    this.nombre = this.route.snapshot.paramMap.get('nombre');
    this.loadMarcas();

    if (this.nombre != '0') {
      this.findID();
    }
  }

  async loadMarcas() {
    try {
      let data: any = await this.wsdlM.getCriteria('',1, 1000);

        if (data.code == 200) {
            this.marcas=data.data.docs;
            console.log(this.marcas)
        }
    } catch (error) {
      console.error('Error al cargar marcas', error);
    }
  }

  async findID() {
    try {
      let data = await this.wsdl.get(this.nombre).then();
        let res = JSON.parse(JSON.stringify(data));
        if (res.code == 200) {
        this.item = res.data;
        this.item.fechaFabricacion=moment(this.item.fechaFabricacion).format('YYYY-MM-DD')
        alertify.notify('Se recuperaron los datos con éxito para actualizar', 'custom').delay(2);
      }
    } catch (error) {
      console.error(error);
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

    const result: any = await this.wsdl.doUpdate(this.nombre,this.item);

    if (result?.code === 200) {
      alertify.notify('🔄 categoria actualizada con éxito', 'custom').delay(2);
        this.back();
    } else if (result?.code === 666) {
      // logout o refresh token
    } else {
      alertify.error(result?.message || 'Error desconocido');
    }

  } catch (error) {
    console.error('Error al crear marca:', error);
    alertify.error('Error al conectar con el servidor');
  } finally {
    this.proccess = false;
  }
}
 async doCreate() {
  try {
    this.proccess = true;
console.log("event",this.item)
    const result: any = await this.wsdl.doInsert(this.item);
console.log("api",result)
    if (result?.code === 200) {
      alertify.success('✅ Se creó con éxito!!!').delay(1);
      this.back();
    } else if (result?.code === 666) {
      // logout o refresh token
    } else {
      alertify.error(result?.message || 'Error desconocido');
    }

  } catch (error) {
    console.error('Error al crear marca:', error);
    alertify.error('Error al conectar con el servidor');
  } finally {
    this.proccess = false;
  }
}


  encontro(event: Marca) {
    if (event.nombre !== undefined) {
      this.item.marca = event;
    }
  }


  back() {
    this.router.navigate(['dashboard/modelo/lst']);
  }
}
