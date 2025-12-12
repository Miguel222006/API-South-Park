import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { CharactersComponent } from './components/characters/characters.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    CharactersComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,  // Para consumir la API
    FormsModule        // Para los formularios (ngModel)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }