import { Routes } from '@angular/router';
import { LoginComponent } from './components/customer-login/customer-login';
import { sign } from 'crypto';
import { SignupComponent } from './components/sign-up/sign-up';
import { TwoFaComponent } from './components/two-factor-authentication/two-factor-authentication';
import { CustomerDashboard } from './components/customer-dashboard/customer-dashboard';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';

export const routes: Routes = [
    {
        path: '',
        component : LoginComponent
    },
    {
        path: 'sign-up',
        component: SignupComponent
    },
    {
        path: '2fa',
        component: TwoFaComponent
    },
    {
        path: 'customer-dashboard',
        component: CustomerDashboard
    },
    {
        path: 'admin-dashboard',
        component: AdminDashboard
    }
];
