import { Routes } from '@angular/router';
import { PhotosComponent } from './features/photos/photos.component';

import { DetailComponent } from './features/detail/detail.component';
import { FavoritesComponent } from './features/favorites/favorites.component';

export const routes: Routes = [
  {
    path: '',
    component: PhotosComponent,
  },
  {
    path: 'favorites',
    component: FavoritesComponent,
  },
  {
    path: 'photos/:id',
    component: DetailComponent,
    title: 'Photo — Photo Library',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
