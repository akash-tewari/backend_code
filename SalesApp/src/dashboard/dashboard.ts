import { Component } from '@angular/core';
import { Api } from '../api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  constructor(private api:Api,private route:Router){}
  message:any;
  
 ngOnInit(): void {
  
  this.api.getApis('dashboard').subscribe({
    next: (res: any) => {
      this.message = res.message;
      alert(this.message);

      this.route.navigate([res.redirectTo]);
    },

    // error: (err: any) => {
      

    //   this.route.navigateByUrl('/error');
    // }
  });

    
    
    
  }
}
