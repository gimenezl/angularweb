import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Util } from 'src/util/util';
import { Setting } from 'src/config/setting';

@Injectable({
    providedIn: 'root',
})
export class ModeloService {
    other_header: any;
    api;

    constructor(private http: HttpClient) {
        this.api = Setting.URL + 'Modelo';
    }

    getAll(){
   this.other_header = Util.getHeader();
    return firstValueFrom(this.http.get(this.api + '/Listar',  { headers: this.other_header }));
    }

getCriteria(search: string, page: number, limit: number) {
    const headers = Util.getHeader();
    return firstValueFrom(this.http.get(`${this.api}/ListarPaginado?search=${search}&page=${page}&limit=${limit}`, { headers }));
}

get(nombre:string) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.get(this.api + '/'+nombre,  { headers: this.other_header }));
    }


    doInsert(evento: any) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.post(this.api + '/Alta', evento, { headers: this.other_header }));
    }

 doUpdate(nombre:string,evento: any) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.put(this.api + '/'+nombre, evento, { headers: this.other_header }));
    }



    doDelete(nombre:string) {
    this.other_header = Util.getHeader();
    return firstValueFrom(this.http.delete(this.api + '/'+nombre,  { headers: this.other_header }));
    }




}
