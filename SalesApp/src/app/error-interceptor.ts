import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { catchError, finalize, throwError } from 'rxjs';
import { Loading } from './loading';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  
    // const router = inject(Router);
    const load=inject(Loading);
    
  return next(req).pipe(
    finalize(() => {
      load.hide();
    }),
    catchError((error: HttpErrorResponse) => {

      console.error('HTTP Error:', error);
      console.error('Status:', error.status);
      // setTimeout(()=>{spinner.mode='indeterminate'},3000)

      // if (error.status === 0) {
      //   router.navigateByUrl('/error');
      // }
      // else if (error.status === 403) {
      //   router.navigateByUrl('/error');
      // }
      // else if (error.status >= 500) {
      //   router.navigateByUrl('/error');
      // }
      // else if (error.status === 401) {
      //   // Server unreachable / network error
      //   router.navigateByUrl('/login');
      // }

      return throwError(() => error);
    })
  );
};
