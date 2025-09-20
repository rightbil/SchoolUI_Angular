import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StatRoutingModule } from './stat-routing.module';
import { StatComponent } from './component/stat.component';


@NgModule({
  declarations: [
    StatComponent
  ],
  imports: [
    CommonModule,
    StatRoutingModule
  ]
})
export class StatModule { }
