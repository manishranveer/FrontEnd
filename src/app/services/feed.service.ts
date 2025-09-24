import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../environments/environment';
import { Feed, Comment, Like } from '../models/feed.model';

@Injectable({
  providedIn: 'root'
})
export class FeedService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  getFeeds(pageNumber: number, pageSize: number, userId?: string): Observable<Feed[]> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());
    
    if (userId) {
      params = params.set('userId', userId);
    }

    const headers = new HttpHeaders({
      'Cache-Control': 'public, max-age=3600',
      'Pragma': 'cache'
    });

    return this.http.get<Feed[]>(`${this.apiUrl}/Feeds/getUserFeeds`, { params, headers }).pipe(
      catchError(this.handleError)
    );
  }

  likeUnlikePost(data: { postId: string; userId: string }): Observable<{ liked: boolean; likesCount: number }> {
    return this.http.post<{ liked: boolean; likesCount: number }>(
      `${this.apiUrl}/UserPost/like-unlike-post`, 
      data
    ).pipe(
      catchError(this.handleError)
    );
  }

  getPostLikes(postId: string): Observable<Like[]> {
    return this.http.get<Like[]>(`${this.apiUrl}/UserPost/post-likes`, {
      params: { postId }
    }).pipe(
      catchError(this.handleError)
    );
  }

  getPostComments(postId: string, page: number = 1, limit: number = 20): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.apiUrl}/UserPost/post-comments`, {
      params: { postId, page: page.toString(), limit: limit.toString() }
    }).pipe(
      catchError(this.handleError)
    );
  }

  postComment(data: { postId: string; userId: string; content: string }): Observable<Comment> {
    return this.http.post<Comment>(`${this.apiUrl}/UserPost/create-post-comment`, data).pipe(
      catchError(this.handleError)
    );
  }

  updatePostComment(commentId: string, content: string): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/UserPost/update-post-comment/${commentId}`, 
      { commentContent: content.trim() }
    ).pipe(
      catchError(this.handleError)
    );
  }

  deletePostComment(commentId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/UserPost/delete-post-comment/${commentId}`).pipe(
      catchError(this.handleError)
    );
  }

  reportPost(reportData: { postId: string; reportedUserId: string; reason: string }): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/UserPost/report-post`, reportData).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any): Observable<never> {
    console.error('Feed Service Error:', error);
    return throwError(() => new Error(
      error.error?.message || error.message || 'An unexpected error occurred'
    ));
  }
}