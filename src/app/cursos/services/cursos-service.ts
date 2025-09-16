import { HttpClient } from '@angular/common/http';
import { Curso } from '../model/curso';
import { Injectable } from '@angular/core';
import { delay, first, tap } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class CursosService {

  constructor(private httpClient: HttpClient) { }
  private readonly API= '/assets/cursos.json'


  list() {
    return this.httpClient.get<Curso[]>(this.API)
    .pipe(
      first(),
      delay(5000),
      tap(cursos => console.log(cursos)));
  }
}
