import {
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
} from '@angular/core';

@Directive({
  selector: '[appInfiniteScroll]',
  standalone: true,
})

// https://dev.to/krivanek06/angular-infinite-scrolling-2jab
export class InfiniteScrollDirective implements OnInit {
  @Output() nearEnd: EventEmitter<void> = new EventEmitter<void>();

  @Input() threshold = 300;

  private window!: Window;
  private emitted = false;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.window = window;
  }

  @HostListener('window:scroll', ['$event'])
  windowScrollEvent(event: Event) {
    const heightOfWholePage = this.window.document.documentElement.scrollHeight;

    const heightOfElement = this.el.nativeElement.scrollHeight;

    const currentScrolledY = this.window.scrollY;

    const innerHeight = this.window.innerHeight;

    const spaceOfElementAndPage = heightOfWholePage - heightOfElement;

    const scrollToBottom =
      heightOfElement - innerHeight - currentScrolledY + spaceOfElementAndPage;

    if (scrollToBottom < this.threshold) {
      if (!this.emitted) {
        this.emitted = true;
        this.nearEnd.emit();
      }
    } else {
      this.emitted = false;
    }
  }
}
