import { Component, inject } from '@angular/core';
import {PersonService} from '../services/person-service';
import {Person} from '../models/person';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-list-component',
  imports: [
    RouterLink
  ],
  templateUrl: './list-component.html',
  styleUrl: './list-component.css',
})
export class ListComponent {

  //private personSericve: inject(PersonService);
  persons: Person[] = [];

  constructor(
    private personService: PersonService
  ) {}


  ngOnInit(): void {
    this.persons = this.personService.getAll();
  }

  delete(id: number): void {
    if (confirm("Czy na pewno chcesz usunąc tą osobę?")) {
      this.personService.delete(id);
      this.persons = this.personService.getAll();
    }
  }
}
