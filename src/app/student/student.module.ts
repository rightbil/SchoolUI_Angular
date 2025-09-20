import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StudentRoutingModule } from './student-routing.module';
import { StudentComponent } from './component/student.component';


@NgModule({
  declarations: [ // declare as private 
    StudentComponent
  ],
  imports: [
    CommonModule,
    StudentRoutingModule
  ],
  exports:[StudentComponent] // export to other components
})
export class StudentModule { }
