import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Marca } from 'src/app/modelo/component/marca';
import { MarcaService } from 'src/app/servicio/component/marca.service';
declare let alertify: any
@Component({
  selector: 'app-abm-marca',
  templateUrl: './abm-marca.component.html',
  styleUrls: ['./abm-marca.component.css']
})
export class AbmMarcaComponent {

  




  /*
   * control de operaciones a realizar
   */
  proccess: Boolean = false;

  private nombre: any

  item: Marca;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private wsdl: MarcaService
  ) {
    this.item = new Marca();
  }

  ngOnInit() {
    this.nombre = this.route.snapshot.paramMap.get('nombre');
    if(this.nombre != '0'){
      this.findID();
    }
    
  }



   async findID() {
    try {
      
        let data = await this.wsdl.getMarca(this.nombre).then();
        let res = JSON.parse(JSON.stringify(data));
        if (res.code == 200) {
          this.item = new Marca()
          this.item = res.data;
           alertify.notify('se recupero los datos con éxito para actualizar', 'custom').delay(2);;
        }
      
    } catch (error) {

    }
  }

 doAction(f: NgForm) {
    /* validar */



    if (this.nombre != "0" ) {
  
      this.doEdit();
    } else {
      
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

    const result: any = await this.wsdl.doInsert(this.item);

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

  back() {
    this.router.navigate(['dashboard/marca/lst']);
  }


}
