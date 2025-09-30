import { Component } from '@angular/core';
import { ServService } from '../serv.service';

@Component({
  selector: 'app-comp-1',
  templateUrl: './comp-1.component.html',
  styleUrls: ['./comp-1.component.scss']
})
export class Comp1Component {
  constructor(private myService : ServService) {}
  data = this.myService.data
dataSub= this.myService.dataSub
  onValueChange(newData : number) : void {
    this.myService.onValueChange(newData)
  }
}
