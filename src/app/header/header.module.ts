import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HeaderRoutingModule } from './header-routing.module';
import { HeaderComponent } from './component/header.component';


@NgModule({
  declarations: [
    HeaderComponent // declaration and it is private needs to be exposed
    
  ],
  imports: [
    CommonModule,
    HeaderRoutingModule
  ],
  exports:[HeaderComponent] // exposing to outside components 
})
export class HeaderModule { }
