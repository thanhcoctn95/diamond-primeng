import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CarouselComponent } from '../../shared/components/carousel/carousel.component';
import { ImagePreviewComponent } from '../../shared/components/image-preview/image-preview.component';
import { ImageViewerComponent } from '../../shared/components/image-viewer/image-viewer.component';
import { CAROUSEL_TITLE, GALLERY_PHOTOS, IMAGE_DEMO, LAST_PLAYED } from '../../mock/uikit/media.mock';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-uikit-media',
  standalone: true,
  imports: [ButtonModule, CarouselComponent, ImagePreviewComponent, ImageViewerComponent],
  template: `
    <div class="card mb-8!">
      <div class="font-semibold text-xl mb-4">Carousel</div>
      <app-carousel #car class="max-w-sm mx-auto" [items]="tracks" [slidesPerPage]="2.45" [gap]="20">
        <div carouselHeader class="flex items-center justify-between mb-4">
          <div class="font-bold">{{ carouselTitle }}</div>
          <div class="flex items-center gap-2">
            <button pButton type="button" size="small" severity="secondary" icon="pi pi-chevron-left" aria-label="Previous Page" [disabled]="!car.canPrev()" (click)="car.prev()"></button>
            <button pButton type="button" size="small" severity="secondary" icon="pi pi-chevron-right" aria-label="Next Page" [disabled]="!car.canNext()" (click)="car.next()"></button>
          </div>
        </div>
        <ng-template #item let-t>
          <div class="relative">
            <img draggable="false" class="rounded-xl object-cover w-full aspect-square" [src]="t.image" [alt]="t.title" />
          </div>
          <div class="mt-2">
            <div class="font-semibold">{{ t.title }}</div>
            <div class="text-sm text-muted-color">{{ t.artist }}</div>
          </div>
        </ng-template>
      </app-carousel>
    </div>

    <div class="card mb-8!">
      <div class="font-semibold text-xl mb-4">Image</div>
      <div class="flex justify-center">
        <app-image-preview
          [src]="image.src"
          [alt]="image.alt"
          width="20rem"
          aspectRatio="3 / 2"
          radiusClass="rounded-lg"
          [bordered]="false"
          [clickable]="true"
          [showViewButton]="false"
          [showDeleteButton]="false"
          (view)="previewVisible.set(true)"
        />
      </div>
      <app-image-viewer [visible]="previewVisible()" (visibleChange)="previewVisible.set($event)" [imageUrl]="image.src" [toolbar]="true" />
    </div>

    <div class="card">
      <div class="font-semibold text-xl mb-4">Gallery</div>
      <app-image-viewer class="max-w-280 mx-auto" [inline]="true" [images]="photos" height="45rem" />
    </div>
  `,
})
export class MediaDemo {
  readonly carouselTitle = CAROUSEL_TITLE;
  readonly tracks = LAST_PLAYED;
  readonly image = IMAGE_DEMO;
  readonly photos = GALLERY_PHOTOS;

  readonly previewVisible = signal(false);

}
