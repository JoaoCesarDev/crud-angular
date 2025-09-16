import { Component, Inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA,MatDialogContent, MatDialogActions,MatDialogClose,MatDialogTitle } from '@angular/material/dialog';

@Component({
  selector: 'app-error-dialog',
  imports: [MatDialogContent,
            MatDialogActions,
            MatButtonModule,
            MatDialogClose,
            MatDialogTitle
  ],
  templateUrl: './error-dialog.html',
  styleUrl: './error-dialog.scss'

})
export class ErrorDialog {

  constructor( @Inject(MAT_DIALOG_DATA) public data: string){

  }



}
