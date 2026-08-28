import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {products} from '../productList/products.json'
import { MatDivider } from "@angular/material/divider";
import { MatAnchor } from "@angular/material/button";

@Component({
  selector: 'app-product-details',
  imports: [MatDivider, MatAnchor],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss',
})
export class ProductDetails {
  name:string='';
  product:any;
  productlist=products;
  constructor(private route:ActivatedRoute){}
  ngOnInit(): void {
    this.route.params.subscribe((params)=>{
      this.name=params['name'];
    });
    for(let i of this.productlist){
      if(i.productName == this.name){
        this.product=i;
      }
    }
    console.log(this.product);
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    
  }
  
}
