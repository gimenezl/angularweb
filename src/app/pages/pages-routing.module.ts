import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PagesComponent } from './pages.component';
import { LstMarcaComponent } from './lista/lst-marca/lst-marca.component';
import { AbmMarcaComponent } from './component/abm/abm-marca/abm-marca.component';
import { AbmModeloComponent } from './component/abm/abm-modelo/abm-modelo.component';
import { LstModeloComponent } from './lista/lst-modelo/lst-modelo.component';
import { AbmMaquinaComponent } from './component/abm/abm-maquina/abm-maquina.component';
import { LstMaquinaComponent } from './lista/lst-maquina/lst-maquina.component';
import { AbmEstablecimientoComponent } from './component/abm/abm-establecimiento/abm-establecimiento.component';
import { LstEstablecimientoComponent } from './lista/lst-establecimiento/lst-establecimiento.component';
import { AbmAcuerdoComercialComponent } from './component/abm/abm-acuerdo-comercial/abm-acuerdo-comercial.component';
import { LstAcuerdoComercialComponent } from './lista/lst-acuerdo-comercial/lst-acuerdo-comercial.component';
import { InicioComponent } from './inicio/inicio.component';
import { AbmEmpleadoComponent } from './component/abm/abm-empleado/abm-empleado.component';
import { LstEmpleadoComponent } from './lista/lst-empleado/lst-empleado.component';
import { AcuerdoComercialService } from '../servicio/component/acuerdoComercial.service';
import { LstAVencerComponent } from './lista/lst-avencer/lst-avencer.component';








const routes: Routes = [
    {
        path: '',
        component: PagesComponent, // 
        children: [
           { path: 'inicio', component: InicioComponent },
            { path: 'acuerdo-a-vencer', component: LstAVencerComponent },
           
           
            {
                path: 'marca',
                children: [
                    {
                        path: 'abm/:nombre',
                        component: AbmMarcaComponent                    },
                    {
                        path: 'lst',
                        component: LstMarcaComponent 
                    }
                ]
            },

            {
                path: 'modelo',
                children: [
                    {
                        path: 'abm/:nombre',
                        component: AbmModeloComponent                    },
                    {
                        path: 'lst',
                        component: LstModeloComponent 
                    }
                ]
            },
            

            {
                path: 'maquina',
                children: [
                    {
                        path: 'abm/:nroMaquina',
                        component: AbmMaquinaComponent                    },
                    {
                        path: 'lst',
                        component: LstMaquinaComponent 
                    }
                ]
            },

             {
                path: 'establecimiento',
                children: [
                    {
                        path: 'abm/:cuit',
                        component: AbmEstablecimientoComponent                    },
                    {
                        path: 'lst',
                        component: LstEstablecimientoComponent 
                    }
                ]
            },

{
                path: 'acuerdo',
                children: [
                    {
                        path: 'abm/:nroAcuerdo',
                        component: AbmAcuerdoComercialComponent                    },
                    {
                        path: 'lst',
                        component: LstAcuerdoComercialComponent 
                    }
                ]
            },

{
                path: 'empleado',
                children: [
                    {
                        path: 'abm/:legajo',
                        component: AbmEmpleadoComponent                    },
                    {
                        path: 'lst',
                        component: LstEmpleadoComponent 
                    }
                ]
            },

        ],
    },
];
@NgModule({
    imports: [CommonModule, RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class PagesRoutingModule { }