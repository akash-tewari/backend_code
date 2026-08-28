import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Loading } from './loading';
import { finalize } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const load = inject(Loading);
  const token = localStorage.getItem('token');
  // load.show();
  

  if(token && req.headers.get('Authorization') === null) {
    req=req.clone({
      setHeaders:{
        Authorization:'Bearer ${token}'
      }
    });
  }
  
  return next(req).pipe(
    finalize(() => {
      load.hide();
    }),
    (response) => {
      if(response instanceof HttpErrorResponse && response.status === 401) {
        // Handle unauthorized error (e.g., redirect to login page)
        alert
        ('Unauthorized request. Redirecting to login page.');
        // You can implement your redirection logic here
      }
      
      
      // You can modify the response here if needed
      return response;
    }
  );
};
