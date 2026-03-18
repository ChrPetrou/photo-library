import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';
import { PhotoService } from './photo-service.service';
import { Photo } from '../models/photo';

const mockPhotos: Photo[] = [
  {
    id: '1',
    author: 'Author 1',
    download_url: 'url1',
    url: 'url1',
    width: 400,
    height: 600,
  },
  {
    id: '2',
    author: 'Author 2',
    download_url: 'url2',
    url: 'url2',
    width: 400,
    height: 600,
  },
];

describe('PhotoService', () => {
  let service: PhotoService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PhotoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  const flushPhotos = (urlFragment: string, body = mockPhotos) => {
    const req = httpMock.expectOne((r) => r.url.includes(urlFragment));
    req.flush(body);
    tick(300);
    return req;
  };

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getPhotos()', () => {
    it('should fetch and return photos', fakeAsync(() => {
      let result: Photo[] = [];
      service.getPhotos({ page: 1 }).subscribe((data) => (result = data));

      flushPhotos('/v2/list');

      expect(result).toEqual(mockPhotos);
    }));

    it('should include page and limit in the request URL', fakeAsync(() => {
      service.getPhotos({ page: 2, pageSize: 10 }).subscribe();

      const req = flushPhotos('/v2/list');

      expect(req.request.url).toContain('page=2');
      expect(req.request.url).toContain('limit=10');
    }));

    it('should cache results and not repeat the HTTP call', fakeAsync(() => {
      service.getPhotos({ page: 1 }).subscribe();
      flushPhotos('/v2/list');

      service.getPhotos({ page: 1 }).subscribe();
      httpMock.expectNone((r) => r.url.includes('/v2/list'));
    }));
  });

  describe('getPhotoById()', () => {
    it('should fetch a photo by id', fakeAsync(() => {
      let result: Photo | undefined;
      service.getPhotoById('1').subscribe((p) => (result = p));

      flushPhotos('/id/1/info', mockPhotos[0] as any);

      expect(result).toEqual(mockPhotos[0]);
    }));

    it('should use the correct URL', fakeAsync(() => {
      service.getPhotoById('42').subscribe();

      const req = flushPhotos('/id/42/info');

      expect(req.request.method).toBe('GET');
      expect(req.request.url).toContain('/id/42/info');
    }));
  });
});
