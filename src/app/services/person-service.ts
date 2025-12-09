import { Injectable } from '@angular/core';
import {Person} from '../models/person';

@Injectable({
  providedIn: 'root',
})
export class PersonService {

  private storageKey = 'persons';

  constructor() {}

  getAll(): Person[] {
    const data = localStorage.getItem(this.storageKey);
    return data? JSON.parse(data): [];
  }

  getByIndex(index: number): Person | null {
    const persons = this.getAll();
    return persons.find(p => p.id === index) ?? null;
  }

  addPerson(person: Person): void {
    const persons = this.getAll();
    person.id = this.generateId();
    persons.push(person);
    this.save(persons);
  }

  private generateId(): number {
    const persons = this.getAll();
    if (persons.length === 0) return 1;
    return Math.max(...persons.map(p => p.id ?? 0)) + 1;
  }

  private save(persons: Person[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(persons));
  }

  delete(id: number): void {
    const persons = this.getAll();
    const filtered = persons.filter(p => Number(p.id) !== id);
    this.save(filtered);
  }


}
