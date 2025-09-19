import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Notification } from './models/notification.model';
import { NotificationService } from './services/notification.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'Notification Service';

  constructor(
    private notificationService: NotificationService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.notificationService.notification$.subscribe(notification => {
      this.showNotification(notification);
    });
  }

  ngOnDestroy(): void {
    this.notificationService.disconnect();
  }

  private showNotification(notification: Notification): void {
    this.snackBar.open(
      notification.message,
      'Dismiss',
      {
        duration: 5000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
        panelClass: ['notification', `notification-${notification.type.toLowerCase()}`]
      }
    );
  }
}
