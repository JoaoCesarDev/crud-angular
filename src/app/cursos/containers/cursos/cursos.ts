import { CommonModule } from '@angular/common';
import { CursosService } from '../../services/cursos-service';
import { Component, ViewChild,OnInit} from '@angular/core';
import { Curso } from '../../model/curso';

import { Observable } from 'rxjs/internal/Observable';
import { catchError, of, tap } from 'rxjs';
import { MatDialog} from '@angular/material/dialog';
import { ErrorDialog } from '../../../shared/components/error-dialog/error-dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { CursosLista } from "../../components/cursos-lista/cursos-lista";
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConfirmationDialog } from '../../../shared/confirmation-dialog/confirmation-dialog';
import { CursoPage } from '../../model/curso-page';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';



@Component({
  selector: 'app-cursos',
  imports: [
   MatPaginatorModule,
    CommonModule,
    CursosLista,
    MatCardModule,
    MatToolbarModule
],
  templateUrl: './cursos.html',
  styleUrl: './cursos.scss'
})
export class Cursos{


  cursos$: Observable<CursoPage> | null = null;
  displayedColumns =  ['_id','nome', 'categoria','actions'];
  pageIndex: number = 0;
  pageSize: number = 10;

  @ViewChild(MatPaginator) paginator!: MatPaginator;


  constructor(public dialog: MatDialog, private cursosService: CursosService,
    private router:Router,private route:ActivatedRoute,private snackBar: MatSnackBar ){


  }

   ngOnInit() {
    this.refresh();
  }

  refresh(pageEvent: PageEvent = {length: 0,pageIndex: 0, pageSize: 10}):void{
     this.cursos$ = this.cursosService.list(pageEvent.pageIndex, pageEvent.pageSize).pipe(
      tap(() => { this.pageIndex = pageEvent.pageIndex; this.pageSize = pageEvent.pageSize;} ),
      catchError(error=>{
        this.onError('Erro ao carregar a listagem de cursos.');
        return of({ cursos: [], totalElements: 0, totalPages: 0 } as CursoPage);
      })
    );
  }

  onAdd(){
    this.router.navigate(['new'],{relativeTo:this.route});
  }

  onEdit(curso: Curso){
     this.router.navigate(['edit', curso._id],{relativeTo:this.route});
  }

  onRemove(curso: Curso){
    const dialogRef = this.dialog.open(ConfirmationDialog, {
      data: `Tem Certeza que deseja remover o curso? ${curso.nome}`
    });

    dialogRef.afterClosed().subscribe((result:boolean) => {
      if(result){
        this.cursosService.delete(curso._id).subscribe({
          next: () => {this.snackBar.open('Sucesso ao Deletar curso.','',{duration: 3000,
                                                                          verticalPosition:'top',
                                                                          horizontalPosition:'center'});

          },
          error:() => {this.onError('Erro ao deletar Curso!')},
          complete:()=>{this.refresh();}
          });
      }
    });
  }

  onError(errorMensage: string) {
    this.dialog.open(ErrorDialog, {
      data: errorMensage
    });
  }

}

