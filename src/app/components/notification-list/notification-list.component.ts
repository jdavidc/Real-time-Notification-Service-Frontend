import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Notification, NotificationStatus } from '../../models/notification.model';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-notification-list',
  templateUrl: './notification-list.component.html',
  styleUrls: ['./notification-list.component.scss']
})
export class NotificationListComponent implements OnInit, OnDestroy {
  notifications: Notification[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private notificationService: NotificationService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadNotifications();

    // Subscribe to new notifications
    this.notificationService.notification$.subscribe(notification => {
      this.notifications = [notification, ...this.notifications];
    });
  }

  ngOnDestroy(): void {
    // Clean up subscriptions if needed
  }

  loadNotifications(): void {
    this.loading = true;
    this.error = null;

    this.notificationService.getAllNotifications('test-user').subscribe({
      next: (notifications) => {
        this.notifications = notifications;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading notifications:', err);
        this.error = 'Failed to load notifications. Please try again later.';
        this.loading = false;
        this.snackBar.open(this.error, 'Dismiss', { duration: 5000 });
      }
    });
  }

  markAsRead(notification: Notification): void {
    if (notification.id && notification.status !== NotificationStatus.READ) {
      this.notificationService.markAsRead(notification.id).subscribe({
        next: (updatedNotification) => {
          const index = this.notifications.findIndex(n => n.id === notification.id);
          if (index !== -1) {
            this.notifications[index] = updatedNotification;
          }
        },
        error: (err) => {
          console.error('Error marking notification as read:', err);
          this.snackBar.open('Failed to mark notification as read', 'Dismiss', { duration: 3000 });
        }
      });
    }
  }

  deleteNotification(notificationId: string, event: Event): void {
    event.stopPropagation();
    
    this.notificationService.deleteNotification(notificationId).subscribe({
      next: () => {
        this.notifications = this.notifications.filter(n => n.id !== notificationId);
        this.snackBar.open('Notification deleted', 'Dismiss', { duration: 3000 });
      },
      error: (err) => {
        console.error('Error deleting notification:', err);
        this.snackBar.open('Failed to delete notification', 'Dismiss', { duration: 3000 });
      }
    });
  }

  getNotificationIcon(type: string): string {
    switch (type) {
      case 'SUCCESS':
        return 'check_circle';
      case 'WARNING':
        return 'warning';
      case 'ERROR':
        return 'error';
      case 'INFO':
      default:
        return 'info';
    }
  }

  getNotificationClass(type: string): string {
    return `notification-${type.toLowerCase()}`;
  }
}
