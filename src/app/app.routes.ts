import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'cursos'},
  { path: 'cursos',
    loadChildren: ()=>import('./cursos/cursos.routes').then(m=>m.CURSOS_ROUTES)
  }
];
