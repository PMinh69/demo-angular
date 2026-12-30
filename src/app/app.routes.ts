import { Routes } from '@angular/router';
import { Product } from './components/product/product';
import { Detail } from './components/product/detail/detail';
import { Site } from './components/site/site';
import { Dashboard } from './components/dashboard/dashboard';

export const routes: Routes = [
    {
        path:'dashboard',
        component:Dashboard
    },
    {
        path:'product',
        component:Product
    },
    {
        path:'detail',
        component:Detail
    },
    {
        path:'site',
        component:Site
    },
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
  }
];
