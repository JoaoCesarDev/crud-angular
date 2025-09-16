import { FormGroup, UntypedFormArray, UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Location } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class FormUtils {

  constructor(private snackBar: MatSnackBar,private location: Location) { }

  validarTodosOsCamposFormulario(formGroup: UntypedFormGroup | UntypedFormArray) {

      Object.keys(formGroup.controls).forEach(campo => {
        const controle = formGroup.get(campo);
        if (controle instanceof UntypedFormControl) {
          controle?.markAsTouched({ onlySelf: true });

        } else if (controle instanceof UntypedFormGroup || controle instanceof UntypedFormArray) {
          controle?.markAsTouched({ onlySelf: true });

          this.validarTodosOsCamposFormulario(controle);
        }
      });

  }


  getErrorMessage(formGroup: UntypedFormGroup, nomeCampo:string) {

    const campo = formGroup.get(nomeCampo);

    return this.getErrorMessageFormField(campo as UntypedFormControl);

  }

  getErrorMessageFormField(campo: UntypedFormControl): string{
    if (campo?.hasError('required')) {
      return 'campo obrigatório!'
    }else if(campo?.hasError('minlength') && campo?.errors){
      const requiredLength = campo?.errors['minlength']['requiredLength'];
      return `O campo não pode ter menos que ${requiredLength} caracteres.`;
    }else if(campo?.hasError('maxlength') && campo?.errors){
      const requiredLength = campo?.errors['maxlength']['requiredLength'];
      return `O campo não pode ter mais que ${requiredLength} caracteres.`;
    }
      return campo['errors'] ? 'Error' : '';
  }

  getFormArrayFieldErrorMessage(formGroup: UntypedFormGroup, formArrayName: string, nomeCampo: string, index: number): string {
    const formArray = formGroup.get(formArrayName) as UntypedFormArray;
    const campo = formArray.at(index).get(nomeCampo) as UntypedFormControl;

    return this.getErrorMessageFormField(campo);

  }

   isFormArrayRequired(formGroup: UntypedFormGroup, formArrayName: string): boolean {
    const formArray = formGroup.get(formArrayName) as UntypedFormArray;
    return !formArray.valid && formArray.hasError('required') && formArray.touched;
  }
  onSuccess(msg: string){
     this.snackBar.open(msg,'',{duration: 3000});
  }

  onError(msg: string){
    this.snackBar.open(msg,'',{duration: 3000});
  }
  onCancel(){
    this.location.back();
  }
}
