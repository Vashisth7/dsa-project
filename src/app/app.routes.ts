import { Routes } from '@angular/router';
import { LoginComponent } from './login.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'learn/cpp', children: [] },
  { path: 'learn/java', children: [] },
  { path: 'learn/python', children: [] },
  { path: '**', children: [] },
];
