import { Component, computed, inject, Input, signal } from '@angular/core';

import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { Photo } from '../../../core/models/photo';
import { FavoritesService } from '../../../core/services/favorites.service';
@Component({
  selector: 'app-card',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  @Input() photo: Photo | undefined;
  private favoritesService = inject(FavoritesService);
  protected heartHovered = signal(false);
  private router = inject(Router);

  protected isFavorite = computed(() =>
    this.favoritesService.isFavorite(this.photo?.id ?? ''),
  );

  onCardClick(): void {
    this.router.navigate(['/photos', this.photo?.id]);
  }

  onFavoriteClick(event: MouseEvent): void {
    event.stopPropagation();
    this.favoritesService.toggleFavorite(this.photo!).pipe().subscribe();
  }
}
