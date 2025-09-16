import { Component, Input, Output } from '@angular/core';
import { Curso } from '../../model/curso';


import { CategoryPipe } from '../../../shared/pipes/category-pipe';
import { EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';



@Component({
  selector: 'app-cursos-lista',
  imports: [CategoryPipe,MatTableModule, MatPaginatorModule, MatIconModule, MatButtonModule],
  templateUrl: './cursos-lista.html',
  styleUrl: './cursos-lista.scss'
})
export class CursosLista {

constructor(){}

@Input() cursos: Curso[] = [];
@Output() add = new EventEmitter(false);
@Output() edit = new EventEmitter(false);
@Output() remove = new EventEmitter(false);

readonly displayedColumns =  ['_id','nome', 'categoria','actions'];

onAdd(){
  this.add.emit(true);
}

onEdit(curso: Curso){
  this.edit.emit(curso);
}

onRemove(curso: Curso){
  this.remove.emit(curso);
}

}
