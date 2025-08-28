import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OtherStudentsComponent } from './other-students.component';

const routes: Routes = [
  { path: '', component: OtherStudentsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OtherStudentsRoutingModule { }
