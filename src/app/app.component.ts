import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { takeUntil, filter } from 'rxjs/operators';
import { DeviceService } from './services/device.service';
import { SharedService } from './services/shared.service';
import { UserService } from './services/user.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  isMobileView: boolean = false;

  constructor(
    private deviceService: DeviceService,
    private router: Router,
    private sharedService: SharedService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.setupDeviceDetection();
    this.setupRouteMonitoring();
    this.initializeUserData();
  }

  private setupDeviceDetection(): void {
    this.deviceService.deviceType$
      .pipe(takeUntil(this.destroy$))
      .subscribe(deviceType => {
        this.isMobileView = deviceType === 'mobile';
      });
  }

  private setupRouteMonitoring(): void {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe((event: NavigationEnd) => {
        if (event.url === '/' || event.url === '') {
          this.router.navigate(['/feeds']);
        }
      });
  }

  private initializeUserData(): void {
    const userId = localStorage.getItem('userId');
    const username = localStorage.getItem('username');
    const profilePic = localStorage.getItem('profilePic');

    if (userId && username) {
      this.sharedService.setUserInfo(userId, username, profilePic || '');
    } else {
      this.generateNewUser();
    }
  }

  private generateNewUser(): void {
    this.userService.generateUserId()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (userData) => {
          this.sharedService.setUserInfo(
            userData.userId,
            userData.username,
            userData.profilePic
          );
          localStorage.setItem('userId', userData.userId);
          localStorage.setItem('username', userData.username);
          localStorage.setItem('profilePic', userData.profilePic);
        },
        error: (error) => {
          console.error('Failed to generate user ID:', error);
          const fallbackUserId = Math.random().toString(36).substr(2, 9);
          const fallbackUsername = `User_${fallbackUserId.substr(0, 6)}`;
          this.sharedService.setUserInfo(fallbackUserId, fallbackUsername, '');
        }
      });
  }

  @HostListener('window:resize')
  onResize(): void {
    // Device service automatically handles resize events
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}