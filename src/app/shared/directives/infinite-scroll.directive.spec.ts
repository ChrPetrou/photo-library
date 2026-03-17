import { ElementRef } from '@angular/core';
import { InfiniteScrollDirective } from './infinite-scroll.directive';

describe('InfiniteScrollDirective', () => {
  it('should create an instance', () => {
    const mockElementRef = new ElementRef(document.createElement('div'));
    const directive = new InfiniteScrollDirective(mockElementRef);
    expect(directive).toBeTruthy();
  });
});
