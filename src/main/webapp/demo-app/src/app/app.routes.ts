import { Routes } from '@angular/router';
import { LoginComponent } from './login-component/login-component';
import { RegisterComponent } from './register-component/register-component';
import { ProfileConfig } from './profile-config/profile-config';


export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
   { path: 'profile', component: ProfileConfig },
  { path: '', redirectTo: 'login', pathMatch: 'full' } // default route
];