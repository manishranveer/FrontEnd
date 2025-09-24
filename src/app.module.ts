import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

// Import your navigation components (adjust paths if needed)
import { AppNavigationMobileComponent } from './app/app-navigation-desktop/app-navigation-desktop';
import { AppNavigationDesktopComponent } from './app/app-navigation-desktop/app-navigation-desktop';

@NgModule({
  declarations: [
    AppComponent,
    AppNavigationMobileComponent,
    AppNavigationDesktopComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    HttpClientModule,
    RouterModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}

