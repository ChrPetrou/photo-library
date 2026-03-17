import { Component, inject, OnInit, signal } from '@angular/core';

import { Photo } from '../../core/models/photo';
import { PhotoService } from '../../core/services/photo-service.service';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';
import { CardComponent } from '../../shared/components/card/card.component';
import { InfiniteScrollDirective } from '../../shared/directives/infinite-scroll.directive';

@Component({
  selector: 'app-photos',
  imports: [SkeletonComponent, CardComponent, InfiniteScrollDirective],
  templateUrl: './photos.component.html',
  styleUrl: './photos.component.scss',
})
export class PhotosComponent implements OnInit {
  private photoService = inject(PhotoService);

  photos = signal<Photo[]>([]);
  loading = signal(false);
  private page = signal(1);
  private hasMore = signal(true);
  protected skeletons = Array(20).fill(0);

  ngOnInit(): void {
    if (this.photos().length === 0) {
      this.loadPhotos();
    }
  }

  loadPhotos(): void {
    if (this.loading() || !this.hasMore()) return;

    this.loading.set(true);

    this.photoService.getPhotos({ page: this.page(), pageSize: 20 }).subscribe({
      next: (data) => {
        if (data.length === 0) {
          this.hasMore.set(false);
        } else {
          this.photos.update((current) => [...current, ...data]);
          this.page.update((p) => p + 1);
        }
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
