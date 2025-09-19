import { Injectable, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, Subject, throwError } from 'rxjs';
import { catchError, map, tap, takeUntil } from 'rxjs/operators';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { Notification, NotificationStatus, NotificationType } from '../models/notification.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NotificationService implements OnDestroy {
  private apiUrl = environment.apiUrl;
  private wsUrl = environment.wsUrl;
  
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);
  private notificationSubject = new Subject<Notification>();
  private socket$: WebSocketSubject<any> | null = null;
  private destroy$ = new Subject<void>();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 3000;

  public notifications$ = this.notificationsSubject.asObservable();
  public notification$ = this.notificationSubject.asObservable();

  constructor(private http: HttpClient) {
    this.connect();
  }

  private connect(): void {
    if (this.socket$ && !this.socket$.closed) {
      return;
    }

    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.warn('Max reconnection attempts reached');
      return;
    }

    this.socket$ = webSocket({
      url: this.wsUrl,
      openObserver: {
        next: () => {
          console.log('WebSocket connected');
          this.reconnectAttempts = 0; // Reset reconnect attempts on successful connection
        }
      },
      closeObserver: {
        next: () => {
          console.log('WebSocket disconnected');
          this.handleReconnect();
        }
      }
    });

    this.socket$.pipe(
      takeUntil(this.destroy$)
    ).subscribe({
      next: (notification: Notification) => {
        this.notificationSubject.next(notification);
        const currentNotifications = this.notificationsSubject.value;
        this.notificationsSubject.next([notification, ...currentNotifications]);
      },
      error: (error) => {
        console.error('WebSocket error:', error);
        this.handleReconnect();
      }
    });
  }

  private handleReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * Math.pow(1.5, this.reconnectAttempts);
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts}) in ${delay}ms`);
      
      setTimeout(() => {
        if (!this.destroy$.closed) {
          this.connect();
        }
      }, delay);
    } else {
      console.warn('Max reconnection attempts reached. Giving up.');
    }
  }

  public getAllNotifications(userId: string = 'test-user'): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/notifications?userId=${userId}`).pipe(
      tap(notifications => this.notificationsSubject.next(notifications)),
      catchError(this.handleError)
    );
  }

  public getNotification(id: string): Observable<Notification> {
    return this.http.get<Notification>(`${this.apiUrl}/notifications/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  public createNotification(notification: Partial<Notification>): Observable<Notification> {
    return this.http.post<Notification>(`${this.apiUrl}/notifications`, notification).pipe(
      tap(newNotification => {
        const currentNotifications = this.notificationsSubject.value;
        this.notificationsSubject.next([newNotification, ...currentNotifications]);
      }),
      catchError(this.handleError)
    );
  }

  public markAsRead(notificationId: string): Observable<Notification> {
    return this.http.patch<Notification>(
      `${this.apiUrl}/notifications/${notificationId}/read`,
      { status: NotificationStatus.READ }
    ).pipe(
      tap(updatedNotification => {
        const currentNotifications = this.notificationsSubject.value;
        const updatedNotifications = currentNotifications.map(n => 
          n.id === notificationId ? updatedNotification : n
        );
        this.notificationsSubject.next(updatedNotifications);
      }),
      catchError(this.handleError)
    );
  }

  public deleteNotification(notificationId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/notifications/${notificationId}`).pipe(
      tap(() => {
        const currentNotifications = this.notificationsSubject.value;
        const updatedNotifications = currentNotifications.filter(n => n.id !== notificationId);
        this.notificationsSubject.next(updatedNotifications);
      }),
      catchError(this.handleError)
    );
  }

  public sendNotification(notification: Partial<Notification>): void {
    if (this.socket$ && !this.socket$.closed) {
      this.socket$.next(notification);
    } else {
      console.warn('WebSocket is not connected. Attempting to reconnect...');
      this.connect();
      // Queue the notification to be sent after reconnection
      setTimeout(() => {
        if (this.socket$ && !this.socket$.closed) {
          this.socket$.next(notification);
        }
      }, 1000);
    }
  }

  public disconnect(): void {
    this.destroy$.next();
    this.destroy$.complete();
    
    if (this.socket$ && !this.socket$.closed) {
      this.socket$.complete();
      this.socket$ = null;
    }
  }

  private handleError(error: any): Observable<never> {
    console.error('An error occurred:', error);
    return throwError(() => new Error('Something went wrong; please try again later.'));
  }

  ngOnDestroy(): void {
    this.disconnect();
    this.destroy$.next();
    this.destroy$.complete();
  }
}
