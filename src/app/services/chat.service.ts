import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../environments/environment';
import { ChatMessage, ChatUser, Chat } from '../models/chat.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private apiUrl = `${environment.apiUrl}/Messages`;

  constructor(private http: HttpClient) {}

  sendMessage(
    chatId: string | null,
    senderId: string,
    recipientId: string,
    content: string
  ): Observable<ChatMessage> {
    return this.http.post<ChatMessage>(`${this.apiUrl}/send-message`, {
      chatId,
      senderId,
      recipientId,
      content
    }).pipe(
      catchError(this.handleError)
    );
  }

  getChatUsers(userId: string): Observable<ChatUser[]> {
    return this.http.get<ChatUser[]>(`${this.apiUrl}/chat-users/${userId}`).pipe(
      catchError(this.handleError)
    );
  }

  getChatHistory(chatId: string, page: number = 1, limit: number = 50): Observable<ChatMessage[]> {
    return this.http.get<ChatMessage[]>(`${this.apiUrl}/chat-history/${chatId}`, {
      params: { page: page.toString(), limit: limit.toString() }
    }).pipe(
      catchError(this.handleError)
    );
  }

  getNewMessages(): Observable<ChatMessage[]> {
    return this.http.get<ChatMessage[]>(`${this.apiUrl}/get-new-messages`).pipe(
      catchError(this.handleError)
    );
  }

  createChat(participantIds: string[]): Observable<Chat> {
    return this.http.post<Chat>(`${this.apiUrl}/create-chat`, { participantIds }).pipe(
      catchError(this.handleError)
    );
  }

  markAsRead(chatId: string, messageIds: string[]): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/mark-as-read`, { chatId, messageIds }).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any): Observable<never> {
    console.error('Chat Service Error:', error);
    return throwError(() => new Error(
      error.error?.message || error.message || 'An unexpected error occurred'
    ));
  }
}