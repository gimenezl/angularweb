import { HttpHeaders } from "@angular/common/http";
import * as moment from "moment";

import { Cifrado } from "./cifrado";
declare let alertify: any
export class Util {
    //npm install jwt-decode



    public static fecha(f: any) {
        var date1 = new Date();
        const format1 = "YYYY-MM-DD HH:mm:ss"
        return moment(date1).format(format1);
    }

    public static getHeader(includeToken: boolean = true): HttpHeaders {
        if (!includeToken) {
            return new HttpHeaders();
        }
        const token = sessionStorage.getItem("loginAuth");
        if (token) {
            return new HttpHeaders({
                "Authorization": `Bearer ${token}`
            });
        }
        return new HttpHeaders();
    }



    public static setItem(key: string, data: string) {
        try {
            sessionStorage.setItem(key, Cifrado.cifrar(data, 17));

            // sessionStorage.setItem(key, data);
        } catch (error) {
            console.log(error);
        }
    }

    public static getItem(key: string) {
        try {
            let data = sessionStorage.getItem(key);

            // console.log("data intentado descrifrar",)
            return Cifrado.descifrar(data!, 17);
            // return sessionStorage.getItem(key);
        } catch (error) {
            console.log(error);
            return null
        }
    }

    public static autenticacion() {
        try {
            return parseInt(sessionStorage.getItem("token")!) == 1;
        } catch (error) {
            return false
        }

    }

    public static clearItem(key: string) {
        try {
            sessionStorage.removeItem(key);
        } catch (error) {

        }
    }


}