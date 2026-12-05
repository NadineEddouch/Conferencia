import { Component, inject, signal } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Conference } from '../../Models/conference';
import { Confservice } from '../../services/confservice';
import { Booking } from '../../services/booking';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe, RouterLink],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private confservice = inject(Confservice);
  private booking = inject(Booking);

  searchTerm = signal('');

  // utilisé dans le template pour tester si la liste est vide
  conferences = this.confservice.conferences;

  getConferences() {
    return this.confservice.getConferences(this.searchTerm());
  }

  getPlaces(c: Conference) {
    return this.confservice.getPlaces(c);
  }

  register(c: Conference) {
    this.booking.reserver(c);
  }
}