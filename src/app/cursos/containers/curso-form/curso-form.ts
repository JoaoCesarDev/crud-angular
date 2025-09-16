import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CommonModule} from '@angular/common';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, UntypedFormArray, Validators } from '@angular/forms';
import { CursosService } from '../../services/cursos-service';

import { ActivatedRoute } from '@angular/router';
import { Curso } from '../../model/curso';
import { Aula } from '../../model/aula';
import { FormUtils } from '../../../shared/form/form-utils';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';



@Component({
  selector: 'app-curso-form',
  imports: [CommonModule,MatCardModule,MatToolbarModule,ReactiveFormsModule,MatFormFieldModule, MatInputModule, MatSelectModule, MatCardModule, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './curso-form.html',
  styleUrl: './curso-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CursoForm implements OnInit{

  form!: FormGroup;

  constructor(private formBuilder: NonNullableFormBuilder,
    private service: CursosService,
    private route:ActivatedRoute,
    public formUtils: FormUtils) {

     }

  ngOnInit(): void {
    const curso: Curso = this.route.snapshot.data['curso'];
    this.form = this.formBuilder.group({
    _id: [curso._id],
    nome: [curso.nome, [Validators.required, Validators.minLength(5),Validators.maxLength(50)]],
    categoria: [curso.categoria,[Validators.required,Validators.minLength(0)]],
    aulas: this.formBuilder.array(this.retrieveAulas(curso),Validators.required)
  });
   /* this.form.setValue({
      _id: curso._id,
      nome: curso.nome,
      categoria: curso.categoria
    });
     console.log(curso);*/

  }

  getAulasFormArray() {
    return (this.form.get('aulas') as UntypedFormArray).controls;
  }

   adicionarAula() {
    const aulas = this.form.get('aulas') as UntypedFormArray;
    aulas.push(this.criarAula());
  }

  removerAula(index: number) {
    const aulas = this.form.get('aulas') as UntypedFormArray;
    if (aulas.length >= 1) {
      aulas.removeAt(index);
    } else {
      this.formUtils.onError('É necessário pelo menos uma aula.');
    }
  }

  onSubmit(){
    if(this.form.valid){
    this.service.save(this.form.value).subscribe({
  next:(result) => {
    console.log(result);
  },
  error:() => {
    this.formUtils.onError('Erro ao salvar curso!');
  },
  complete:()=>{
    this.formUtils.onSuccess('Curso salvo com sucesso!');
    this.formUtils.onCancel();
  }
  });
  }else{
    this.formUtils.validarTodosOsCamposFormulario(this.form);
    this.formUtils.onError('Preencha todos os campos obrigatórios!');
  }
  }

  private retrieveAulas(curso: Curso): FormGroup<{id:FormControl<number | null>, nome: FormControl<string | null>,
    enderecoUrl: FormControl<string | null>}>[] {
    // Verifica se o curso possui aulas e se é um array, caso contrário cria uma
    const aulas: FormGroup[] = [];
    if (curso?.aulas && Array.isArray(curso.aulas)) {
      curso.aulas.forEach((aula: Aula) => {
        aulas.push(this.criarAula(aula));
      });
    }else{
      aulas.push(this.criarAula());
    }
    return aulas;
  }

  private criarAula(aula: Aula = { id: 0, nome: '', enderecoUrl: '' }): FormGroup {
    return this.formBuilder.group({
      id: [aula.id],
      nome: [aula.nome, [Validators.required, Validators.minLength(10), Validators.maxLength(100)]],
      enderecoUrl: [aula.enderecoUrl, [Validators.required, Validators.minLength(10), Validators.maxLength(20)]]
    });
  }
}
