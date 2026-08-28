import { HttpClient } from '@angular/common/http';
import { inject, Inject, Service } from '@angular/core';
import { BehaviorSubject, catchError, Observable, of, tap } from 'rxjs';

@Service()
export class AuthService {
    private http=inject(HttpClient);
    private userSubject= new BehaviorSubject<any>(null);
    user$=this.userSubject.asObservable();

    checkSession(){
        return this.http.get('http://localhost:3000/auth/user',{withCredentials:true}).pipe(
            tap((user)=>{
                this.userSubject.next(user);
            }),
            catchError((err:any)=>{
                this.userSubject.next(null);
                return of(null);
            })
        )
    }

}
