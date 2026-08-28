import { Component, Input } from '@angular/core';
import { Api } from '../../api';
import { catchError } from 'rxjs';

@Component({
  selector: 'app-error-page',
  imports: [],
  templateUrl: './error-page.html',
  styleUrl: './error-page.scss',
})
export class ErrorPage {
@Input() errmsg:any;

constructor(private api:Api){

}


// getErrmsg(){
 
// }
// ngOnInit(): void {
//   this.getErrmsg(); 
// }
}
