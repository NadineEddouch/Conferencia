import { Injectable, computed, inject, signal } from '@angular/core';
import { Conference } from '../Models/conference';
import { Confservice } from './confservice';

@Injectable({
  providedIn: 'root',
})
export class Booking {
  private confservice = inject(Confservice);

  // conférences réservées par l'utilisateur
  reservations = signal<Conference[]>([]);

  // nombre de conférences réservées (affiché dans la navbar)
  nbReservations = computed(() => this.reservations().length);

  reserver(c: Conference) {
    if (this.confservice.getPlaces(c) > 0) {
      c.nbParticipants++;
      if (!this.reservations().includes(c)) {
        this.reservations.update(list => [...list, c]);
      }
    }
  }
}