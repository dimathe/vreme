import { Component, signal, ViewEncapsulation } from '@angular/core';
import { RightContainer } from "./right-container/right-container";
import { LeftContainer } from "./left-container/left-container";
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {HttpClient} from '@angular/common/http'

@Component({
  selector: 'app-root',
  imports: [RightContainer, LeftContainer,FontAwesomeModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  encapsulation: ViewEncapsulation.None
})
export class App {
  protected readonly title = signal('weatherapp');
}
