import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WishItem } from '../shared/Models/wishItem';
@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  items= [
    new WishItem("Angular"),
    new WishItem("stage",true)
  ];
  title = 'ISET';
}
