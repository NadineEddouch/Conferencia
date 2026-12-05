import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { ConferenceDetails } from './components/conference-details/conference-details';
import { Profil } from './components/profil/profil';
import { Friends } from './components/friends/friends';
import { Notifications } from './components/notifications/notifications';
import { Errorpage } from './components/errorpage/errorpage';

export const routes: Routes = [
  { path: '', redirectTo: 'conferences', pathMatch: 'full' },
  { path: 'conferences', component: ConferenceList },
  { path: 'conferences/:id', component: ConferenceDetails },
  { path: 'profil', component: Profil },
  { path: 'friends', component: Friends },
  { path: 'notifications', component: Notifications },
  { path: '**', component: Errorpage },
];