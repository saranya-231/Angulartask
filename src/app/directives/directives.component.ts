import { Component } from '@angular/core';

@Component({
  selector: 'app-directives',
  standalone: false,
  templateUrl: './directives.component.html',
  styleUrl: './directives.component.css'
})
export class DirectivesComponent {
  
  // *ng if
   isLoggedIn = true;


  // *ngFor

  fruits =["Apple","Banana","Grapes"];

//*ngSwitch
  color : String = 'red';

}
