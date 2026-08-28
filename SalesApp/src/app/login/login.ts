import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField, MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { Api } from '../../api';
import {signInWithEmailAndPassword} from 'firebase/auth';
import { authenticator } from '../firebase.config';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, ɵInternalFormsSharedModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  
  loginform:any;
  constructor(private fb:FormBuilder,private api:Api,private router:Router) {}
  ngOnInit(): void {
    this.loginform=this.fb.group({
      email:['',Validators.required],
      password:['',Validators.required]
    })
  }

  public get email() {
    return this.loginform.get('email');
  }

  public get password() {
    return this.loginform.get('password');
  }

  async readData(){
    console.log(this.loginform.value);
    const user=await signInWithEmailAndPassword(authenticator,this.email.value,this.password.value);
    const id= await user.user.getIdToken();

    this.api.postApis('signIn',{token:id}).subscribe({
      next:(response:any)=>{
        this.router.navigate([response.redirectTo]);
      },
      error:(err:any)=>{
        alert(err.message);
      }
    })
  }

}
