import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { CursosRoutingModule } from './cursos-routing-module';
import { AppMaterialModule } from '../shared/app-material/app-material-module';





@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    CursosRoutingModule,
    MatTableModule,
    AppMaterialModule,

  ],
  exports:[]
})
export class CursosModule { }
