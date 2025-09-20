import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderModule } from './header/header.module';
import { StudentModule } from './student/student.module';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HeaderModule,
    StudentModule, // will bring all the exported modules inside it to be exported here in stead of one by one.
    HttpClientModule, // for the http call we need the clientModule will serve across the modules
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
