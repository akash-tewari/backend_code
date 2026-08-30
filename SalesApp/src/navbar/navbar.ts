import { NgTemplateOutlet, NgIf } from '@angular/common';
import { Component, Input, input, SimpleChanges, TemplateRef } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatNavList, MatListItem } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatDrawerContainer, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, ɵEmptyOutletComponent, RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Api } from '../api';
import { AuthService } from '../app/auth-service';
import { AsyncPipe } from '@angular/common';
import { MatInput } from "@angular/material/input";
import { FormsModule } from "@angular/forms";
import { MatAnchor } from "@angular/material/button";
import { Tooltip } from "../app/tooltip/tooltip";

@Component({
  selector: 'app-navbar',
  imports: [
    MatIconModule,
    MatNavList,
    MatListItem,
    MatMenuModule,
    // MatDrawerContainer,
    MatSidenavModule,
    MatToolbarModule,
    // NgTemplateOutlet,
    RouterOutlet,
    RouterLinkWithHref,
    NgIf,
    AsyncPipe,
    MatInput,
    FormsModule,
    MatAnchor,
    NgTemplateOutlet,
    Tooltip
],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  @Input() temp:TemplateRef<unknown> | undefined;
  btnStatus: boolean=true;
  @Input() show: any;
  constructor(public route:Router,private api:Api, public auth:AuthService) {
    
    
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    
  }
  checkAuth(){
  this.api.getApis('signIn').subscribe(async(res:any)=>{
    const mssg=await res.message;
      if ( mssg === "user active"){
        this.btnStatus=false;
      }
      else{
        this.btnStatus=true;
      }
    });
    return this.btnStatus;
  }
  ngOnChanges(changes: SimpleChanges): void {
    //Called before any other lifecycle hook. Use it to inject dependencies, but avoid any serious work here.
    //Add '${implements OnChanges}' to the class.
    
  }
}
