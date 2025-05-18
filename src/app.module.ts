import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // <-- import FormsModule ở đây
import { AppComponent } from './app/app.component';


@NgModule({
  declarations: [
    // Các component khác
  ],
  imports: [
    BrowserModule,AppComponent,
    FormsModule, // <-- thêm FormsModule vào đây
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
