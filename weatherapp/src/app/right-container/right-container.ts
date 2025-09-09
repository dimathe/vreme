import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faThumbsUp,faThumbsDown,faFrown,faSmile } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-right-container',
  imports: [NgIf,FontAwesomeModule],
  templateUrl: './right-container.html',
  styleUrl: './right-container.css'
})
export class RightContainer {
  today:boolean = false;
  week:boolean =true;
  celcius:boolean =true;
  fahrenheit:boolean=false;
  faThumbsUp:any=faThumbsUp;
  faThumbsDown:any=faThumbsDown;
  faFrown:any=faFrown;
  faSmile:any=faSmile;
  onTodayClick(){
    this.today=true;
    this.week=false;
  }

  onWeekClick(){
    this.week=true
    this.today=false;
  }
  onCelciusClick(){
    this.celcius=true;
    this.fahrenheit=false;
  }
  onFahrenheitClick(){
    this.fahrenheit=true;
    this.celcius=false;
  }
}
