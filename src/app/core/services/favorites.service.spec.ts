// favorites.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { FavoritesService } from './favorites.service';
import { Photo } from '../models/photo';

const mockPhoto: Photo = {
  id: '1',
  author: 'Test Author',
  download_url: 'https://picsum.photos/id/1/400/600',
  url: 'https://picsum.photos/id/1/400/600',
  width: 400,
  height: 600,
};

describe('FavoritesService', () => {
  let service: FavoritesService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(FavoritesService);
  });

  afterEach(() => localStorage.clear());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should start with empty favorites', () => {
    expect(service.getFavorites()).toEqual([]);
  });

  it('should add a photo to favorites', () => {
    service.addFavorite(mockPhoto).subscribe();
    expect(service.getFavorites().length).toBe(1);
  });

  it('should not add duplicate photos', () => {
    service.addFavorite(mockPhoto).subscribe();
    service.addFavorite(mockPhoto).subscribe();
    expect(service.getFavorites().length).toBe(1);
  });

  it('should remove a photo from favorites', () => {
    service.addFavorite(mockPhoto).subscribe();
    service.removeFavorite(mockPhoto).subscribe();
    expect(service.getFavorites().length).toBe(0);
  });

  it('should return true if photo is favorite', () => {
    service.addFavorite(mockPhoto).subscribe();
    expect(service.isFavorite(mockPhoto.id)).toBe(true);
  });

  it('should return false if photo is not favorite', () => {
    expect(service.isFavorite(mockPhoto.id)).toBeFalse();
  });
});
