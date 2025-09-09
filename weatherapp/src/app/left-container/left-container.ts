import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMagnifyingGlass,faLocation,faCloud,faCloudRain } from '@fortawesome/free-solid-svg-icons';
import { WeatherService } from '../service/weather';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-left-container',
  imports: [FontAwesomeModule],
  templateUrl: './left-container.html',
  styleUrl: './left-container.css'
})
export class LeftContainer {
  faMagnifyingGlass:any=faMagnifyingGlass;
  faLocation:any=faLocation
  faCloud:any = faCloud
  faCloudRain:any =faCloudRain

  constructor(weatherService:WeatherService){}
}
