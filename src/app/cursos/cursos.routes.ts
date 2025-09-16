import { Routes } from "@angular/router";
import { CursoForm } from "./containers/curso-form/curso-form";
import { Cursos } from "./containers/cursos/cursos";
import { cursoResolver } from "./guards/curso-resolver";


export const CURSOS_ROUTES: Routes = [
  {path: '', component: Cursos},
  {path: 'new', component: CursoForm, resolve: {curso: cursoResolver}},
  {path: 'edit/:id', component: CursoForm, resolve: {curso: cursoResolver}}
 // {path: 'remove/:id', component: Cursos, resolve: {curso: cursoResolver}}
];
