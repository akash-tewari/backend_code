import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class Api {
    constructor(private http:HttpClient) {}

    getApis(route:string) {
        return this.http.get(`http://localhost:3000/${route}`,{withCredentials:true});
    }
    postApis(route:string, data:any) {
        return this.http.post(`http://localhost:3000/${route}`, data,{withCredentials:true});
    }
}
