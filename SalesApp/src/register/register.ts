import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup, AbstractControl } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { Api } from '../api';
import { Router } from '@angular/router';
import { leadingComment } from '@angular/compiler';
import { NgStyle } from "../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressBarModule,
],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register implements OnInit, OnDestroy {
  registerForm:any;
  percent:number=0;
  spCh:boolean=false;
  num:boolean=false;
  upLC:boolean=false;
  minlen:boolean=false;
  color:string="red";
  strength: number=0;
  message: any;
  constructor(
    private fb: FormBuilder,
    private api: Api,
    private router: Router
  ) {}



  ngOnInit() {
    this.registerForm = this.fb.group({
    userName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [
      Validators.required,
      Validators.minLength(8),
      this.hasSpcChar,
      this.hasNumber,
      this.hasUpperCaseorLowerCase
    ]]
  });
   this.password.valueChanges.subscribe((value:string|null) => {
      this.strength = this.calculateStrength(value || '');
    });

    this.api.getApis('register').subscribe({
    next: (res: any) => {
      this.message = res.message;
      console.log(this.message);

      this.router.navigate([res.redirectTo]);
    },
    error:(err)=>{
      this.router.navigate([err.redirectTo]);
    }

    // error: (err: any) => {
      

    //   this.route.navigateByUrl('/error');
    // }
  });
  }
  // message(message: any) {
  //   throw new Error('Method not implemented.');
  // }
  


  get userName() {
    return this.registerForm.get('userName');
  }

  get email() {
    return this.registerForm.get('email');
  }

  get password() {
    return this.registerForm?.get('password');
  }
  hasNumber(control:AbstractControl){
    return (/\d/).test(control.value);
  }
  hasUpperCaseorLowerCase(control:AbstractControl){
    return /[A-Za-z]/.test(control.value);
  }
  hasSpcChar(control:AbstractControl){
    return /[._\-]/.test(control.value);
  }

  ngOnDestroy() {
    this.registerForm.reset();
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.api.postApis('register',this.registerForm.value).subscribe({
        next:(response:any)=>{
          console.log(response);
          this.router.navigate([response.redirectTo]);
          
        },
        error:(err)=>{
          if(err.status===409){
            alert("Email already in use");
          }
          
        }
      })
    //  else {
    //   this.registerForm.markAllAsTouched();
    // }
  
    }
}


  // calculatePercent(control:AbstractControl){
  //   let percent=0;
  //   if(this.hasNumber(control)&& this.password.value!='' && this.num==false){
  //     this.percent+=25;
  //     this.num=true;
      
  //   }
  //   else if(this.hasUpperCaseorLowerCase(control) && this.password.value!=''&& this.upLC==false){
  //     this.percent+=25;
  //     this.upLC=true;
  //   }
  //   else if(this.hasSpcChar(control) && this.password.value!=''&&this.spCh==false){
  //     this.percent+=25;
  //     this.spCh=true;
      
  //   }
  //   else if(control.value.length==8 && this.minlen==false){
  //     this.percent+=25;
  //     this.minlen=true;
      
  //   }

  //   if (this.hasNumber(control)==false && (this.num && this.upLC && this.spCh && this.minlen)) {
  //     this.percent -= 25;
  //     this.num = false;
      
  //   }
  //   else if (this.hasUpperCaseorLowerCase(control)==false && (this.num && this.upLC && this.spCh && this.minlen)) {
  //     this.percent -= 25;
  //     this.upLC = false;
      
  //   }
  //   else if (this.hasSpcChar(control)==false && (this.num && this.upLC && this.spCh && this.minlen)) {
  //     this.percent -= 25;
  //     this.spCh = false;
      
  //   }
  //   else if(control.value.length<8 && (this.num && this.upLC && this.spCh && this.minlen)){
  //     this.percent-=25;
  //     this.minlen=false;
  //   }
  //   else{
  //     this.percent=0;
  //   }
    

  // }

   calculateStrength(password: string): number {
    let score = 0;

    if (password.length >= 8) score += 25;
    if (/[A-Z]/.test(password)) score += 25;
    if (/[a-z]/.test(password)) score += 25;
    if (/[0-9]/.test(password)) score += 15;
    if (/[^A-Za-z0-9]/.test(password)) score += 10;

    return Math.min(score, 100);
  }
  setColor(value:number){
    this.color="red";
    document.addEventListener('input', (event) => {

  const input = event.target as HTMLInputElement;
  const value = Number(input.value);

  const progress = document.getElementById('progress');
  progress?.style.opacity!='1';

  if (progress) {

    switch (value) {

      case 25:
        progress.style.color = 'red';
        break;

      case 50:
        progress.style.color = 'yellow';
        break;

      case 75:
        progress.style.color = 'blue';
        break;

      case 100:
        progress.style.color = 'green';
        break;
    }
  }
});
  }
}