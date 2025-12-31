import { Routes } from '@angular/router';
import { Home } from '../pages/home/home';
import { Login } from '../pages/login/login';
import { UserList } from '../pages/users/user-list/user-list';
import { authGuard } from '../core/guards/auth-guard';
import { UserAdd } from '../pages/users/user-add/user-add';

export const routes: Routes = [
    {path:'', component : Home},
    {path: 'login',component: Login},
    {path:'users', component:UserList, canActivate : [authGuard]},
    {path: 'user/add', component: UserAdd, canActivate : [authGuard]}
];
