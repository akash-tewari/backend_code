import { Routes } from '@angular/router';
import { Home } from '../home/home';
import { Register } from '../register/register';
import { Dashboard } from '../dashboard/dashboard';
import { ErrorPage } from './error-page/error-page';
import { Login } from './login/login';
import { Product } from './product/product';
import { About } from './about/about';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'register',component:Register},
    {path:'dashboard',component:Dashboard},
    {path:'login', component:Login},
    {path:'products', component:Product},
    {path:'products/:name', component:ProductDetails},
    {path:'about', component:About}
];
