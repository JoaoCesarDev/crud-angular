import { HttpClient } from '@angular/common/http';
import { Curso } from '../model/curso';
import { Injectable } from '@angular/core';
import { delay, first, tap } from 'rxjs/operators';
import { Observable, PartialObserver } from 'rxjs';
import { CursoPage } from '../model/curso-page';


@Injectable({
  providedIn: 'root'
})
export class CursosService {

  constructor(private httpClient: HttpClient) { }
  private readonly API= 'api/cursos'

  private cache: Curso[] = [];

  list(page = 0, pageSize = 10){
    return this.httpClient.get<CursoPage>(this.API, { params: { page, pageSize } })
      .pipe(
        first(),
        // delay(3000),
        //  tap(cursos => console.log(cursos))
      );

  }

  save(record: Partial<{ _id: string | null;
    nome: string | null;
    categoria: string | null;
    }>){
    //  console.log(record);
     if(record._id){
    //console.log('update');
      return this.update(record);
     }
    // console.log('create');

      return this.create(record);
  }

  private create(record: Partial<{
    nome: string | null;
    categoria: string | null;
    }>){
       return this.httpClient.post<Curso>(this.API,record)
      .pipe(first());
  }

  private update(record: Partial<{ _id: string | null;
    nome: string | null;
    categoria: string | null;
    }>){
    return this.httpClient.put<Curso>(`${this.API}/${record._id}`,record)
    .pipe(first());
  }

  delete(id: string){
      return this.httpClient.delete(`${this.API}/${id}`)
      .pipe(first());
  }

  findById(id: string){
    return this.httpClient.get<Curso>(`${this.API}/${id}`);
  }
}
