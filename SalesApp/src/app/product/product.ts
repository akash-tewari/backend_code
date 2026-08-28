import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatAnchor } from "@angular/material/button";
import { MatButtonModule } from '@angular/material/button';
import {products} from '../productList/products.json'
import { ActivatedRoute, Params, Route, Router } from '@angular/router';
import { switchMap } from 'rxjs';
import {MatRadioModule} from '@angular/material/radio';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  imports: [MatCardModule, MatButtonModule, MatRadioModule, FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product {
sortCalled:boolean=false;

  constructor(private route:Router){}
  productList=products;

  // sort(arr:any,order:string){
  //   const len=arr.length;
  //   let sortedArr=Array(len);
  //   for(let i in arr){
  //     let idx=Number(i);
  //     if(order=='<'){
  //       if(len-idx!=1){
  //         if(arr[idx].price<=arr[idx+1].price){
  //           sortedArr[idx]=arr[idx]
  //         }
  //       }
  //     }
  //   }
  // }
  
  onSelect(type:string){
    this.sortCalled=true;
    let len=this.productList.length;
    let orignalList=this.productList;
    let sortedList=Array(len);
    if(type==='low-to-high'){
      sortedList=orignalList.sort((a,b):any=>{return Number(a.price)-Number(b.price)});
    }
    else if(type==='high-to-low'){
      sortedList=orignalList.sort((a,b)=>{return Number(b.price)-Number(a.price)});
    }
    
    return sortedList
  }

  onclick(product:any){
    this.route.navigate(['/products',product.productName]);
  }

}
