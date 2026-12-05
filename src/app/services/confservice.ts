import { Injectable, signal } from '@angular/core';
import { Conference } from '../Models/conference';

@Injectable({
  providedIn: 'root',
})
export class Confservice {
  conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Les nouveautés d’Angular 21 : signals, zoneless et contrôle de flux natif.',
      date: new Date(2027, 10, 15),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur la gestion d’état réactive avec les signals.',
      date: new Date(2027, 10, 30),
      place: 'Ariana',
      maxParticipants: 30,
      nbParticipants: 24,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Panorama des technologies web modernes.',
      date: new Date(2027, 10, 20),
      place: 'Sousse',
      maxParticipants: 50,
      nbParticipants: 50,
    },
    {
      id: 4,
      title: 'TypeScript Day',
      description: 'Édition 2025, déjà terminée.',
      date: new Date(2025, 4, 10),
      place: 'Monastir',
      maxParticipants: 80,
      nbParticipants: 80,
    },
  ]);

  // conférences à venir filtrées par titre
  getConferences(search: string) {
    const today = new Date();
    return this.conferences().filter(
      c => c.date > today && c.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  getPlaces(c: Conference) {
    return c.maxParticipants - c.nbParticipants;
  }
    getById(id: number) {
    return this.conferences().find(c => c.id === id);
  }
}