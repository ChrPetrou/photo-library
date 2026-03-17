import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { PhotoService } from '../../core/services/photo-service.service';
import { Photo } from '../../core/models/photo';
import { MatButtonModule } from '@angular/material/button';
import { FavoritesService } from '../../core/services/favorites.service';
import { SkeletonComponent } from '../../shared/components/skeleton/skeleton.component';
import { catchError } from 'rxjs';

@Component({
  selector: 'app-detail',
  imports: [MatButtonModule, SkeletonComponent],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss',
})
export class DetailComponent implements OnInit {
  private photoService = inject(PhotoService);
  private favoritesService = inject(FavoritesService);
  private router = inject(Router);
  protected photo = signal<Photo | null>(null);
  protected isFavorite = computed(() =>
    this.favoritesService.isFavorite(this.photo()?.id ?? ''),
  );
  protected isLoading = signal(true);

  ngOnInit() {
    const id = this.router.url.split('/').pop();
    if (!id) {
      this.router.navigate(['/']);
      return;
    }
    this.photoService
      .getPhotoById(id)
      .pipe(
        catchError((err) => {
          console.error('Failed to get photo', err);
          this.router.navigate(['/']);
          throw err;
        }),
      )
      .subscribe({
        next: (photo) => this.photo.set(photo),
        complete: () => this.isLoading.set(false),
      });
  }

  toggleFavorite() {
    this.favoritesService
      .toggleFavorite(this.photo()!)
      .pipe(
        catchError((err) => {
          console.error('Failed to toggle favorite', err);
          throw err;
        }),
      )
      .subscribe();
  }
}
