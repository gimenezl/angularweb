import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Util } from 'src/util/util';
import { Setting } from 'src/config/setting';



@Injectable({
    providedIn: 'root',
})
export class EmpleadoService {
    other_header: any;
    api;

    constructor(private http: HttpClient) {
        this.api = Setting.URL + 'Empleado';
    }


getCriteria(search: string, page: number, limit: number) {
    const headers = Util.getHeader();
    return firstValueFrom(this.http.get(`${this.api}/ListarPaginado?search=${search}&page=${page}&limit=${limit}`, { headers }));
}

getEmpleado(legajo:string) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.get(this.api + '/'+legajo,  { headers: this.other_header }));
    }


    doInsert(evento: any) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.post(this.api + '/Alta', evento, { headers: this.other_header }));
    }

 doUpdate(legajo:any,evento: any) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.put(this.api + '/'+legajo, evento, { headers: this.other_header }));
    }



    doDelet(legajo:any) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.delete(this.api + '/'+legajo,  { headers: this.other_header }));
    }




}