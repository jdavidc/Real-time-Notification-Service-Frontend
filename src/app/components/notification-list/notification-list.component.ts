import { Component, OnInit, OnDestroy } from '@angular/core';
import { Notification, NotificationService } from '../../services/notification.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-notification-list',
  templateUrl: './notification-list.component.html',
  styleUrls: ['./notification-list.component.scss']
})
export class NotificationListComponent implements OnInit, OnDestroy {
  notifications: Notification[] = [];
  loading = true;
  private notificationSubscription: Subscription | null = null;

  constructor(
    private notificationService: NotificationService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadNotifications();
    
    // Subscribe to real-time notifications
    this.notificationSubscription = this.notificationService.notificationReceived$
      .subscribe(notification => {
        this.notifications = [notification, ...this.notifications];
      });
  }

  ngOnDestroy(): void {
    if (this.notificationSubscription) {
      this.notificationSubscription.unsubscribe();
    }
  }

  loadNotifications(): void {
    this.loading = true;
    this.notificationService.getNotifications().subscribe({
      next: (notifications) => {
        this.notifications = notifications;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading notifications:', error);
        this.snackBar.open('Failed to load notifications', 'Dismiss', {
          duration: 5000
        });
        this.loading = false;
      }
    });
  }

  markAsRead(notification: Notification): void {
    if (notification.read) return;
    
    this.notificationService.markAsRead(notification.id).subscribe({
      next: () => {
        notification.read = true;
      },
      error: (error) => {
        console.error('Error marking notification as read:', error);
        this.snackBar.open('Failed to mark notification as read', 'Dismiss', {
          duration: 3000
        });
      }
    });
  }

  deleteNotification(notification: Notification, event: Event): void {
    event.stopPropagation();
    
    this.notificationService.deleteNotification(notification.id).subscribe({
      next: () => {
        this.notifications = this.notifications.filter(n => n.id !== notification.id);
        this.snackBar.open('Notification deleted', 'Dismiss', {
          duration: 3000
        });
      },
      error: (error) => {
        console.error('Error deleting notification:', error);
        this.snackBar.open('Failed to delete notification', 'Dismiss', {
          duration: 3000
        });
      }
    });
  }

  getNotificationIcon(type: string): string {
    switch (type) {
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'success':
        return 'check_circle';
      case 'info':
      default:
        return 'info';
    }
  }
}
