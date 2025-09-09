import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LocationDetails } from '../Models/LocationDetails';
import { WheaterDetails } from '../Models/WeatherDetails';
import { TemperatureData } from '../Models/TemperatureData';
import { TodayData } from '../Models/TodayData';
import { WeekData } from '../Models/WeekData';
import { TodaysHighlight } from '../Models/TodaysHighlights';
import { Observable } from 'rxjs';
import { EnviromentalVariables } from '../Environment/EnviromentVariables';
import { response } from 'express';
@Injectable({
  providedIn: 'root'
  
})
export class WeatherService {
  cityName:string='Belgrade';
  language:string = 'en-US'
  date:string = '20200622'
  units:string= 'm'
  currentTime:Date
  
  locationDetails?: LocationDetails;
  wheaterDetails?: WheaterDetails;
  temperatureData: TemperatureData = new TemperatureData();
  todayData?: TodayData;
  weekData?: WeekData;
  todaysHighlight?: TodaysHighlight;
  


  constructor(private httpClient: HttpClient) { 
    this.getData();
  
  }

  preapareData():void{
    this.temperatureData.day = this.wheaterDetails['v3-wx-observations-current'].dayOfWeek;
    this.currentTime=new Date()
    this.temperatureData.time= '${'
  }

  getLocationDetails(cityName:string, language:string):Observable<LocationDetails>{

    return this.httpClient.get<LocationDetails>(EnviromentalVariables.weatherApiForecastBaseURL,{
      headers: new HttpHeaders()
      .set(EnviromentalVariables.xRapidApiKeyName,EnviromentalVariables.xRapidApiKeyValue)
      .set(EnviromentalVariables.xRapidApiHostName,EnviromentalVariables.xRapidApiHostValue),
      params: new HttpParams()
      .set('query', cityName)
      .set('language', language)
    })
  }
  getWeatherReport(date:string, latitude:number, longitude:number, language:string, units:string):Observable<WheaterDetails>{
    return this.httpClient.get<WheaterDetails>(EnviromentalVariables.weatherApiForecastBaseURL,{
      headers: new HttpHeaders()
      .set(EnviromentalVariables.xRapidApiKeyName,EnviromentalVariables.xRapidApiKeyValue)
      .set(EnviromentalVariables.xRapidApiHostName,EnviromentalVariables.xRapidApiHostValue),
      params: new HttpParams()
      .set('date',date)
      .set('latitude', latitude)
      .set('longitude', longitude)
      .set('language', language)
      .set('units', units)
    });
  }
  getData(){
    var latitude = 0;
    var longitude = 0;
    this.getLocationDetails(this.cityName,this.language).subscribe({
      next:(response)=>{
        this.locationDetails=response;
        latitude=this.locationDetails?.location.latitude[0]
        longitude=this.locationDetails?.location.longitude[0]
        console.log(this.locationDetails);
        
         
      }
    })
    this.getWeatherReport(this.date,latitude,longitude,this.language,this.units).subscribe({
      next:(response)=>{
        this.wheaterDetails=response;
        console.log(this.wheaterDetails);
        this.preapareData();
      }
    })
  }
}
