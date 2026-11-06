import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'learn/cpp', children: [] },
  { path: 'learn/java', children: [] },
  { path: 'learn/python', children: [] },
  { path: '**', children: [] },
];
