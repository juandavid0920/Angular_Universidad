import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/security/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'start', pathMatch: 'full', },
  { path: 'start', loadChildren: () => import('./modules/home/pages/start/start.module').then(m => m.StartModule) },
  { path: 'courses', loadChildren: () => import('./modules/home/pages/courses/courses.module').then(m => m.CoursesModule), canActivate: [AuthGuard] },
  { path: 'my-courses', loadChildren: () => import('./modules/home/pages/my-courses/my-courses.module').then(m => m.MyCoursesModule), canActivate: [AuthGuard] },
  { path: 'other-students', loadChildren: () => import('./modules/home/pages/other-students/other-students.module').then(m => m.OtherStudentsModule), canActivate: [AuthGuard] },
  { path: 'account', loadChildren: () => import('./modules/home/pages/account/account.module').then(m => m.AccountModule) },
  { path: '**', redirectTo: 'start' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
