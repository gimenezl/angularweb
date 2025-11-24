import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PagesRoutingModule } from './pages-routing.module';
import { HttpClientModule } from '@angular/common/http';

import { PagesComponent } from './pages.component';

import { CommonModule, DecimalPipe } from '@angular/common';
import { SidebarComponent } from './compartido/sidebar/sidebar.component';

import { LoadingComponent } from './compartido/loading/loading.component';

import { FilMarcaComponent } from './component/filtro/fil-marca/fil-marca.component';
import { AbmMarcaComponent } from './component/abm/abm-marca/abm-marca.component';
import { LstMarcaComponent } from './lista/lst-marca/lst-marca.component';
import { AbmModeloComponent } from './component/abm/abm-modelo/abm-modelo.component';
import { FilModeloComponent } from './component/filtro/fil-modelo/fil-modelo.component';
import { LstModeloComponent } from './lista/lst-modelo/lst-modelo.component';
import { CmbMarcaComponent } from './component/combo/cmb-marca/cmb-marca.component';
import { AbmMaquinaComponent } from './component/abm/abm-maquina/abm-maquina.component';
import { FilMaquinaComponent } from './component/filtro/fil-maquina/fil-maquina.component';
import { LstMaquinaComponent } from './lista/lst-maquina/lst-maquina.component';
import { CmbModeloComponent } from './component/combo/cmb-modelo/cmb-modelo.component';
import { AbmEstablecimientoComponent } from './component/abm/abm-establecimiento/abm-establecimiento.component';
import { FilEstablecimientoComponent } from './component/filtro/fil-establecimiento/fil-establecimiento.component';
import { LstEstablecimientoComponent } from './lista/lst-establecimiento/lst-establecimiento.component';
import { AbmAcuerdoComercialComponent } from './component/abm/abm-acuerdo-comercial/abm-acuerdo-comercial.component';
import { FilAcuerdoComercialComponent } from './component/filtro/fil-acuerdo-comercial/fil-acuerdo-comercial.component';
import { LstAcuerdoComercialComponent } from './lista/lst-acuerdo-comercial/lst-acuerdo-comercial.component';
import { CmbMaquinaComponent } from './component/combo/cmb-maquina/cmb-maquina.component';
import { CmbEstablecimientoComponent } from './component/combo/cmb-establecimiento/cmb-establecimiento.component';
import { InicioComponent } from './inicio/inicio.component';
import { AbmEmpleadoComponent } from './component/abm/abm-empleado/abm-empleado.component';
import { FilEmpleadoComponent } from './component/filtro/fil-empleado/fil-empleado.component';
import { LstEmpleadoComponent } from './lista/lst-empleado/lst-empleado.component';
import { LstAVencerComponent } from './lista/lst-avencer/lst-avencer.component';







@NgModule({
    declarations: [
        PagesComponent,
        SidebarComponent,
       
     
        
        LoadingComponent,
                                  
                                  FilMarcaComponent,
                                  AbmMarcaComponent,
                                  LstMarcaComponent,
                                  AbmModeloComponent,
                                  FilModeloComponent,
                                  LstModeloComponent,
                                  CmbMarcaComponent,
                                  AbmMaquinaComponent,
                                  FilMaquinaComponent,
                                  LstMaquinaComponent,
                                  CmbModeloComponent,
                                  AbmEstablecimientoComponent,
                                  FilEstablecimientoComponent,
                                  LstEstablecimientoComponent,
                                  AbmAcuerdoComercialComponent,
                                  FilAcuerdoComercialComponent,
                                  LstAcuerdoComercialComponent,
                                  CmbMaquinaComponent,
                                  CmbEstablecimientoComponent,
                                  InicioComponent,
                                  AbmEmpleadoComponent,
                                  FilEmpleadoComponent,
                                  LstEmpleadoComponent,
                                  LstAVencerComponent,
        






    ],
    exports: [],
    imports: [

        CommonModule,
        FormsModule,
        HttpClientModule,
        PagesRoutingModule,

    ],

    providers: [DecimalPipe,

    ],
    bootstrap: [PagesComponent],

    schemas: [
        CUSTOM_ELEMENTS_SCHEMA // Tells Angular we will have custom tags in our templates
    ]
})
export class PagesModule { }