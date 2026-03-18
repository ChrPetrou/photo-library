import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Photo } from '../models/photo';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private STORAGE_KEY = 'favorites';

  addFavorite = (photo: Photo): Observable<Photo> => {
    if (this.isFavorite(photo.id)) return of(photo);
    const updated = [...this._favorites(), photo];
    this._favorites.set(updated);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
    return of(photo);
  };

  removeFavorite = (photo: Photo): Observable<Photo> => {
    const updated = this._favorites().filter((fav) => fav.id !== photo.id);
    this._favorites.set(updated);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
    return of(photo);
  };

  toggleFavorite = (photo: Photo): Observable<Photo> => {
    return this.isFavorite(photo.id)
      ? this.removeFavorite(photo)
      : this.addFavorite(photo);
  };

  isFavorite = (photoId: string): boolean => {
    return this._favorites().some((fav) => fav.id === photoId);
  };

  getFavorites = (): Photo[] => {
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  private _favorites = signal<Photo[]>(this.getFavorites());
  readonly favorites = this._favorites.asReadonly();
}
