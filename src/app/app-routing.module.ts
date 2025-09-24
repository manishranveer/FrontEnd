import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
//   { path: 'feeds', loadChildren: () => import('./feeds/feeds.module').then(m => m.FeedsModule) },
//   { path: '', redirectTo: 'feeds', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
