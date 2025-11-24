import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Marca } from 'src/app/modelo/component/marca';
import { MarcaService } from 'src/app/servicio/component/marca.service';
import { FilMarcaComponent } from '../../component/filtro/fil-marca/fil-marca.component';
declare let alertify: any
@Component({
  selector: 'app-lst-marca',
  templateUrl: './lst-marca.component.html',
  styleUrls: ['./lst-marca.component.css']
})
export class LstMarcaComponent {


  @ViewChild(FilMarcaComponent, { static: true }) fil!: FilMarcaComponent;


  entity = 'marca';

  items: Marca[];
  item: Marca;


  constructor(private wsdl: MarcaService, private router: Router,
  ) {
    this.item = new Marca();
    this.items = [];

  }

  ngOnInit() {

  }

  
  preDelete(item: Marca) {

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

      const data = await this.wsdl.doDelet(this.item.nombre!).then();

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
  doFound(event: Marca[]) {
    this.items = event;



  }

  linkear(nombre?: any) {

    this.router.navigateByUrl('dashboard/marca/abm/' + nombre);
  }

}






