import { CommonModule } from '@angular/common';
import { CursosService } from './../services/cursos-service';
import { Component, OnInit } from '@angular/core';
import { Curso } from '../model/curso';
import { AppMaterialModule } from '../../shared/app-material/app-material-module';
import { Observable } from 'rxjs/internal/Observable';
import { catchError, of } from 'rxjs';
import { MatDialog} from '@angular/material/dialog';
import { ErrorDialog } from '../../shared/components/error-dialog/error-dialog';
import { CategoryPipe } from '../../shared/pipes/category-pipe';


@Component({
  selector: 'app-cursos',
  imports: [
          AppMaterialModule,
          CommonModule,
          CategoryPipe
          ],
  templateUrl: './cursos.html',
  styleUrl: './cursos.scss'
})
export class Cursos{


  cursos$: Observable <Curso[]>;
  displayedColumns =  ['nome', 'categoria'];


  constructor(public dialog: MatDialog, private cursosService: CursosService ){

    this.cursos$ = this.cursosService.list().pipe(
      catchError(error=>{
        this.onError('Erro ao carregar a listagem de cursos.');
        return of([])
      })
    );
  }
  onError(errorMensage: string) {
    this.dialog.open(ErrorDialog, {
      data: errorMensage
    });
  }
}

