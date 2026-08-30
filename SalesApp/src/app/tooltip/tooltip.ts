import { AsyncPipe, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatIcon } from "@angular/material/icon";
import { MatToolbarModule } from "@angular/material/toolbar";
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-tooltip',
  imports: [MatIcon, MatToolbarModule,NgIf,AsyncPipe],
  templateUrl: './tooltip.html',
  styleUrl: './tooltip.scss',
})
export class Tooltip {
  constructor(public auth:AuthService){}
  clicked:boolean=false;
  @Input() cont: any=null;
  @Input() page:string='';
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    if(this.page=="dashboard"){
      let searchBar=document.getElementById('search');
      if(searchBar){
        searchBar.style="margin-right:calc(100vw/3)"
      }
    }
  }
  // @Output() toggleStatus=new EventEmitter<boolean>();
  
  
  // toggler(elem:any){
  //   this.sendData();
  //   return elem.toggle();
    
  // }

  // sendData(){
  //   if(this.cont){
  //     this.clicked=this.cont.toggle();
  //   }
  //   if(this.clicked)
  //     this.toggleStatus.emit(true);
  //   else{
  //     this.toggleStatus.emit(false);
  //   }
    
    
  //   return this.clicked;    
  // }
}
