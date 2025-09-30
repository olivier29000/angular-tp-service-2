import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServService {

  data : number = 0

  
  dataSub  = new BehaviorSubject<number>(0)
  constructor() { }

  onValueChange(newData : number) : void {
    this.data =  newData
    this.dataSub.next(newData)
  }
}
