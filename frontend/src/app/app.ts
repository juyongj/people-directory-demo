import { Component } from '@angular/core';
import { PersonListComponent } from './components/person-list/person-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PersonListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'People Directory';
}