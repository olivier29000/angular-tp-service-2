import { Component } from '@angular/core';
import { ServService } from '../serv.service';

@Component({
  selector: 'app-comp-2',
  templateUrl: './comp-2.component.html',
  styleUrls: ['./comp-2.component.scss']
})
export class Comp2Component {

  constructor(private myService : ServService) {}
  data = this.myService.data
  dataSub= this.myService.dataSub

}
