import { Component, computed, Inject, inject } from '@angular/core';
import { FavoritesService } from '../../core/services/favorites.service';
import { CardComponent } from '../../shared/components/card/card.component';

@Component({
  selector: 'app-favorites',
  imports: [CardComponent],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.scss',
})
export class FavoritesComponent {
  private favoritesService = inject(FavoritesService);
  favorites = computed(() => this.favoritesService.getFavorites());
}
