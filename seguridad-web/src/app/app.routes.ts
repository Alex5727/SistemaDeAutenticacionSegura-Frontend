import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';

export const routes: Routes = [

{
    path:'login',
    component:LoginComponent
},

{
    path:'register',
    component:RegisterComponent
},

{
    path:'dashboard',
    component:DashboardComponent,
    canActivate:[authGuard]
},

{
    path:'',
    redirectTo:'login',
    pathMatch:'full'
}

];


