import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { CookieUtils } from '../utils/cookie.utils';
import { UserData } from '../models/user-data.model';

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  private userIdSubject = new BehaviorSubject<string | null>(null);
  private usernameSubject = new BehaviorSubject<string | null>(null);
  private profilePicSubject = new BehaviorSubject<string | null>(null);
  private chatUserSubject = new BehaviorSubject<Partial<UserData> | null>(null);

  constructor() {
    this.initializeFromCookies();
  }

  private initializeFromCookies(): void {
    const userId = CookieUtils.getCookie('userId');
    const username = CookieUtils.getCookie('username');
    const profilePic = CookieUtils.getCookie('profilePic');

    if (userId) this.userIdSubject.next(userId);
    if (username) this.usernameSubject.next(username);
    if (profilePic) this.profilePicSubject.next(profilePic);
  }

  // User info methods
  setUserInfo(userId: string, username: string, profilePic: string): void {
    this.userIdSubject.next(userId);
    this.usernameSubject.next(username);
    this.profilePicSubject.next(profilePic);
    
    CookieUtils.setCookie('userId', userId, 365);
    CookieUtils.setCookie('username', username, 365);
    CookieUtils.setCookie('profilePic', profilePic, 365);
  }

  clearUserInfo(): void {
    this.userIdSubject.next(null);
    this.usernameSubject.next(null);
    this.profilePicSubject.next(null);
    
    CookieUtils.deleteCookie('userId');
    CookieUtils.deleteCookie('username');
    CookieUtils.deleteCookie('profilePic');
  }

  // Chat user methods
  setChatUserInfo(userInfo: Partial<UserData>): void {
    this.chatUserSubject.next(userInfo);
  }

  clearChatUserInfo(): void {
    this.chatUserSubject.next(null);
  }

  // Observable getters
  getUserId(): Observable<string | null> {
    return this.userIdSubject.asObservable().pipe(distinctUntilChanged());
  }

  getUsername(): Observable<string | null> {
    return this.usernameSubject.asObservable().pipe(distinctUntilChanged());
  }

  getProfilePic(): Observable<string | null> {
    return this.profilePicSubject.asObservable().pipe(distinctUntilChanged());
  }

getUserInfo(): Observable<{ userId: string | null; username: string | null; profilePic: string | null }> {
  return this.userIdSubject.pipe(
    distinctUntilChanged(),
    map(userId => ({
      userId,
      username: this.usernameSubject.value,
      profilePic: this.profilePicSubject.value
    }))
  );
}

  getChatUserInfo(): Observable<Partial<UserData> | null> {
    return this.chatUserSubject.asObservable().pipe(distinctUntilChanged());
  }
}