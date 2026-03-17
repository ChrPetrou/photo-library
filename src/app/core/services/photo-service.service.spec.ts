import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';
import { PhotoService } from './photo-service.service';

const mockPhotos = [
  {
    id: '1',
    author: 'Author 1',
    download_url: 'url1',
    width: 400,
    height: 600,
  },
  {
    id: '2',
    author: 'Author 2',
    download_url: 'url2',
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

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch photos and return Observable', fakeAsync(() => {
    let result: any[] = [];
    service.getPhotos({ page: 1 }).subscribe((data) => (result = data));

    const req = httpMock.expectOne((r) => r.url.includes('/v2/list'));
    expect(req.request.method).toBe('GET');
    req.flush(mockPhotos);
    tick(300);

    expect(result.length).toBe(2);
    expect(result[0].id).toBe('1');
  }));

  it('should use correct page and pageSize in url', fakeAsync(() => {
    service.getPhotos({ page: 2, pageSize: 10 }).subscribe();

    const req = httpMock.expectOne(
      (r) => r.url.includes('page=2') && r.url.includes('limit=10'),
    );
    expect(req).toBeTruthy();
    req.flush(mockPhotos);
    tick(300);
  }));

  it('should cache page and return it without http call', fakeAsync(() => {
    service.getPhotos({ page: 1 }).subscribe();
    const req = httpMock.expectOne((r) => r.url.includes('/v2/list'));
    req.flush(mockPhotos);
    tick(300);

    service.getPhotos({ page: 1 }).subscribe();
    httpMock.expectNone((r) => r.url.includes('/v2/list'));
  }));

  it('should fetch photo by id', fakeAsync(() => {
    let result: any;
    service.getPhotoById('1').subscribe((p) => (result = p));

    const req = httpMock.expectOne((r) => r.url.includes('/id/1/info'));
    expect(req.request.method).toBe('GET');
    req.flush(mockPhotos[0]);
    tick(300);

    expect(result.id).toBe('1');
    expect(result.author).toBe('Author 1');
  }));

  it('should use correct url for photo by id', fakeAsync(() => {
    service.getPhotoById('42').subscribe();

    const req = httpMock.expectOne((r) => r.url.includes('/id/42/info'));
    expect(req).toBeTruthy();
    req.flush(mockPhotos[0]);
    tick(300);
  }));
});
