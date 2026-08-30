import { Component } from '@angular/core';
import { Api } from '../api';
import { Router } from '@angular/router';
import { Navbar } from "../navbar/navbar";
import { Tooltip } from "../app/tooltip/tooltip";
import { MatSidenav, MatSidenavModule } from "@angular/material/sidenav";
import { MatNavList, MatListItem } from '@angular/material/list';
import { SideBar } from "../app/side-bar/side-bar";
import { MatCardModule } from "@angular/material/card";

@Component({
  selector: 'app-dashboard',
  imports: [Navbar, Tooltip, MatSidenav, MatSidenavModule, MatNavList, MatListItem, SideBar, MatCardModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
toggle: any;
  constructor(private api:Api,private route:Router){}
  message:any;

  recieveData(data:any){
    this.toggle=data;
    console.log(data);
  }
  
 ngOnInit(): void {


  
  // this.api.getApis('dashboard').subscribe({
  //   next: (res: any) => {
  //     this.message = res.message;
  //     alert(this.message);

  //     this.route.navigate([res.redirectTo]);
  //   },

  //   // error: (err: any) => {
      

  //   //   this.route.navigateByUrl('/error');
  //   // }
  // });

    
    
    
  }
}
