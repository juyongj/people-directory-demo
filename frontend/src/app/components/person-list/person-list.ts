import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface Person {
  id: number;
  first_name: string;
  last_name: string;
  age: number | null;
  city: string | null;
  created_at: string;
}

@Component({
  selector: 'app-person-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './person-list.html',
  styleUrl: './person-list.css'
})
export class PersonListComponent implements OnInit {

  people: Person[] = [];
  loading = true;
  error: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<Person[]>('http://localhost:3000/api/people')
      .subscribe({
        next: (data) => {
          this.people = data;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Cannot connect to the backend';
          this.loading = false;
          console.error(err);
        }
      });
  }
}