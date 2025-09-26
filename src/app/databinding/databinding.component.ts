import { Component } from '@angular/core';

@Component({
  selector: 'app-databinding',
  standalone: false,
  templateUrl: './databinding.component.html',
  styleUrl: './databinding.component.css'
})
export class DatabindingComponent {
    title = 'Angular Data Binding Demo';
 
  name: string = 'Alice';
  
  onButtonClick() {
    alert('Button clicked! Name is: ' + this.name);
  }

}
