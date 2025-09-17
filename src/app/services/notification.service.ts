import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

export interface Notification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  type: 'info' | 'warning' | 'error' | 'success';
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private apiUrl = environment.apiUrl;
  private wsUrl = environment.wsUrl;
  private socket: WebSocket | null = null;
  private notificationSubject = new Subject<Notification>();
  
  // Public observable for components to subscribe to
  public notificationReceived$ = this.notificationSubject.asObservable();
  
  constructor(private http: HttpClient) {}

  // Connect to WebSocket
  public connect(): void {
    if (this.socket) {
      return;
    }

    this.socket = new WebSocket(this.wsUrl);

    this.socket.onopen = (event) => {
      console.log('WebSocket connection established');
    };

    this.socket.onmessage = (event) => {
      const notification = JSON.parse(event.data) as Notification;
      this.notificationSubject.next(notification);
    };

    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    this.socket.onclose = (event) => {
      console.log('WebSocket connection closed');
      this.socket = null;
      // Attempt to reconnect after a delay
      setTimeout(() => this.connect(), 5000);
    };
  }

  // Get all notifications
  getNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/notifications`);
  }

  // Get a single notification by ID
  getNotification(id: string): Observable<Notification> {
    return this.http.get<Notification>(`${this.apiUrl}/notifications/${id}`);
  }

  // Mark a notification as read
  markAsRead(id: string): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/notifications/${id}/read`, {});
  }

  // Delete a notification
  deleteNotification(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/notifications/${id}`);
  }

  // Close WebSocket connection when service is destroyed
  public disconnect(): void {
    if (this.socket) {
      this.socket.close();
    }
  }
}
