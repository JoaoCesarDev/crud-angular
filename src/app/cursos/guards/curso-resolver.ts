import { ActivatedRouteSnapshot, MaybeAsync, RedirectCommand, Resolve, RouterStateSnapshot} from '@angular/router';
import { CursosService } from '../services/cursos-service';
import { Observable, of } from 'rxjs';
import { Curso } from '../model/curso';
import {  Injectable } from '@angular/core';

@Injectable({
  providedIn:'root'
})
export class cursoResolver implements Resolve<Curso>{
  constructor(private service: CursosService){}
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<Curso> {
    if(route.params && route.params['id'] ){
    return this.service.findById(route.params['id']);
  }
  return of({_id: '', nome: '', categoria: '', aulas: [] });
  }

};
