import { Routes } from '@angular/router';
import {Authorization} from './views/authorization/authorization';
import {NoteFound} from './views/note-found/note-found';

export const APP_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'authorization',
    pathMatch: 'full',
  },
  {
    path: 'authorization',
    component: Authorization,
    title: 'Авторизация',
  },
  {
    path: "**",
    component:  NoteFound
  }
];
