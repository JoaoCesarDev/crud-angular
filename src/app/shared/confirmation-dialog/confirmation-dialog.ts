import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogContent, MatDialogActions } from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';


@Component({
  selector: 'app-confirmation-dialog',
  imports: [MatDialogContent,MatDialogActions,MatDialogContent,MatButtonModule],
  templateUrl: './confirmation-dialog.html',
  styleUrl: './confirmation-dialog.scss',

})
export class ConfirmationDialog {

  constructor(public dialogRef: MatDialogRef<ConfirmationDialog>,
  @Inject(MAT_DIALOG_DATA) public data: string){}


  onConfirm(result:boolean): void {
    this.dialogRef.close(result);
  }


}
