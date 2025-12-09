import {Component, signal, inject} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {CommonModule} from '@angular/common';
import {Person} from '../models/person';
import {PersonService} from '../services/person-service';


@Component({
  selector: 'app-details-component',
  imports: [CommonModule, RouterLink],
  templateUrl: './details-component.html',
  styleUrl: './details-component.css',
})
export class DetailsComponent {
  personID = signal('');
  private activatedRoute = inject(ActivatedRoute);

  person: Person | null = null;

  constructor(
    private personService: PersonService
  ) {
    this.activatedRoute.params.subscribe((params) => {
      this.personID.set(params['id']);

      this.person = this.personService.getByIndex(Number(this.personID()));

    console.log(this.personID());
    console.log("Odebrana osoba:", this.person);
    })
  }
}
