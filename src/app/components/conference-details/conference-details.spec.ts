import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Confservice } from '../../services/confservice';
import { Booking } from '../../services/booking';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  private confservice = inject(Confservice);
  private booking = inject(Booking);

  // paramètre :id de la route (withComponentInputBinding)
  id = input<string>();

  conference = computed(() => this.confservice.getById(Number(this.id())));

  getPlaces() {
    const c = this.conference();
    return c ? this.confservice.getPlaces(c) : 0;
  }

  register() {
    const c = this.conference();
    if (c) {
      this.booking.reserver(c);
    }
  }
}