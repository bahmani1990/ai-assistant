import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private snackBar = inject(MatSnackBar);

  success(message: string): void {
    this.show(message, 'notification-success');
  }

  error(message: string): void {
    this.show(message, 'notification-error');
  }

  warning(message: string): void {
    this.show(message, 'notification-warning');
  }

  info(message: string): void {
    this.show(message, 'notification-info');
  }

  private show(message: string, panelClass: string): void {
    this.snackBar.open(message, 'بستن', {
      duration: 3500,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      direction: 'rtl',
      panelClass: [panelClass]
    });
  }
}