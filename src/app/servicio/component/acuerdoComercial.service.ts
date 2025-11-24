import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Util } from 'src/util/util';
import { Setting } from 'src/config/setting';



@Injectable({
    providedIn: 'root',
})
export class AcuerdoComercialService {
    other_header: any;
    api;

    constructor(private http: HttpClient) {
        this.api = Setting.URL + 'AcuerdoComercial';
    }


getCriteria(search: string, page: number, limit: number) {
    const headers = Util.getHeader();
    return firstValueFrom(this.http.get(`${this.api}/ListarPaginado?search=${search}&page=${page}&limit=${limit}`, { headers }));
}

getAcuerdo(nroAcuerdo:any) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.get(this.api + '/'+nroAcuerdo,  { headers: this.other_header }));
    }


    doInsert(evento: any) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.post(this.api + '/Alta', evento, { headers: this.other_header }));
    }

 doUpdate(nroAcuerdo:any,evento: any) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.put(this.api + '/'+nroAcuerdo, evento, { headers: this.other_header }));
    }

getProximosAVencer(dias?: number) {
  if (dias != null) {
    return this.http.get(this.api + '/ProximosAVencer?dias=' + dias).toPromise();
  }
  return this.http.get(this.api + '/ProximosAVencer').toPromise();
}


    doDelet(nroAcuerdo:any) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.delete(this.api + '/'+nroAcuerdo,  { headers: this.other_header }));
    }




}