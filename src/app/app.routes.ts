import { Routes } from '@angular/router';
import { Rick } from './pages/rick/rick';

export const routes: Routes = [
  {
    path: '',
    component: Rick,
  },
  {
    path: 'pokemon/:name',
    loadComponent: () => import('./components/details-pokemon/details-pokemon').then( c => c.DetailsPokemon)
  },
  {
    path: 'pokemon',
    loadComponent: () =>
      import('./pages/pokemon/pokemon').then((c) => c.Pokemon),
  },

  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
