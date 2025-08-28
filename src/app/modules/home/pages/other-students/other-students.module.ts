import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OtherStudentsRoutingModule } from './other-students-routing.module';
import { OtherStudentsComponent } from './other-students.component';


@NgModule({
  declarations: [
    OtherStudentsComponent
  ],
  imports: [
    CommonModule,
    OtherStudentsRoutingModule
  ]
})
export class OtherStudentsModule { }
