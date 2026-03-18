import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { delay, Observable, of, tap } from 'rxjs';
import { Photo } from '../models/photo';

@Injectable({
  providedIn: 'root',
})
export class PhotoService {
  private baseURL = 'https://picsum.photos';
  private http = inject(HttpClient);
  private cache = new Map<number, Photo[]>(); // keep data for each page in cache

  private get randomDelay() {
    return 200 + Math.floor(Math.random() * 100);
  }

  getPhotos = ({
    page,
    pageSize = 20,
  }: {
    page: number;
    pageSize?: number;
  }): Observable<Photo[]> => {
    if (this.cache.has(page)) {
      return of(this.cache.get(page)!);
    }

    return this.http
      .get<Photo[]>(`${this.baseURL}/v2/list?page=${page}&limit=${pageSize}`)
      .pipe(
        delay(this.randomDelay),
        tap({ next: (data) => this.cache.set(page, data) }),
      );
  };

  getPhotoById = (id: string): Observable<Photo> => {
    return this.http
      .get<Photo>(`${this.baseURL}/id/${id}/info`)
      .pipe(delay(this.randomDelay));
  };
}
