import { Component, inject, Inject, signal } from '@angular/core';
import { Route, Router, RouterOutlet } from '@angular/router';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
// import {MatLabel} from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import{MatButtonModule} from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Api } from '../api';
import { Loading } from './loading';
import { ErrorPage } from "./error-page/error-page";
import { MatMenuContent } from "@angular/material/menu";
import { Navbar } from "../navbar/navbar";
import { AuthService } from './auth-service';

@Component({
  selector: 'app-root',
  imports: [MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatButtonModule, MatProgressSpinnerModule, ErrorPage, Navbar, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('SalesApp');
  message: any;
  load=inject(Loading);
  haserror=signal(false);
  
  
  constructor(private route:Router, private api:Api, private auth:AuthService) {
    this.load.show();

  setTimeout(() => {
    this.load.hide();
  }, 5000);
  }
   ngOnInit(): void {
  const start = performance.now();
  this.auth.checkSession().subscribe()

this.api.getApis('').subscribe({
  next: (res:any)=>{
    this.message=res.message;
    if(this.message=='user active'){
      this.route.navigate([res.redirectTo]);
    }
    const end = performance.now();
    const timeTaken = end - start;
    console.log(`Time taken to load the app: ${timeTaken} milliseconds`);
  },

  error:(err:any)=>{
    err.status==0?this.message="Server Unreachable / Network Error":this.message=err.message;
    this.haserror.set(true);
    console.error('Error loading the app:', err);
  }
});
}
  

  
}
