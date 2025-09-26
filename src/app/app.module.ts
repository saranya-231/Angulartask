import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DirectivesComponent } from './directives/directives.component';
import { FormsModule } from '@angular/forms';
import { SampletaskComponent } from './sampletask/sampletask.component';
@NgModule({
  declarations: [
    AppComponent,
    DirectivesComponent,
    SampletaskComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule, 

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
