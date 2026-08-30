import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatNavList, MatListItem, MatDivider } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatDrawerContainer, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, ɵEmptyOutletComponent, RouterLink } from '@angular/router';
import { Navbar } from "../navbar/navbar";
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-home',
  imports: [MatToolbarModule, MatIconModule, MatButtonModule, MatMenuModule, MatSidenavModule, RouterLink, MatDivider, MatChipsModule, MatCardModule, Navbar],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})


export class Home {
  constructor(public route:Router){}

  logOut(){

  }

  // openNav(event:Event){
  //   let view=false;

    
  // }
}
