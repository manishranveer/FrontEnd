import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Subject, fromEvent } from 'rxjs';
import { debounceTime, takeUntil } from 'rxjs/operators';
import { DeviceUtils } from '../utils/device.utils';

export type DeviceType = 'mobile' | 'tablet' | 'desktop';

@Injectable({
  providedIn: 'root'
})
export class DeviceService implements OnDestroy {
  private destroy$ = new Subject<void>();
  private deviceTypeSubject = new BehaviorSubject<DeviceType>(DeviceUtils.getDeviceType());
  
  deviceType$ = this.deviceTypeSubject.asObservable();

  constructor() {
    this.setupResizeListener();
  }

  private setupResizeListener(): void {
    fromEvent(window, 'resize')
      .pipe(
        debounceTime(300),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.deviceTypeSubject.next(DeviceUtils.getDeviceType());
      });
  }

  isMobile(): boolean {
    return this.deviceTypeSubject.value === 'mobile';
  }

  isTablet(): boolean {
    return this.deviceTypeSubject.value === 'tablet';
  }

  isDesktop(): boolean {
    return this.deviceTypeSubject.value === 'desktop';
  }

  getDeviceType(): DeviceType {
    return this.deviceTypeSubject.value;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}