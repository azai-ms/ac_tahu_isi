import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Main } from './pages/main/main';
import { AuthGuard } from './services/auth/auth';

export const routes: Routes = [
    {
        path: 'login',
        component: Login,
        title: "Login | Admin Waktu Tahu Isi"
    },
    {
        path: '',
        loadComponent: () => import('./pages/main/main').then(m => m.Main),
        title: "Dashboard | Admin Waktu Tahu Isi",
        canActivate: [AuthGuard]
    }
];
