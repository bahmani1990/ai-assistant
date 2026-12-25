import {
  Component,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  ElementRef,
  signal,
  inject,
} from '@angular/core';
import * as maplibregl from 'maplibre-gl';
import { Map } from 'maplibre-gl';
import { NotificationService } from '../../core/services/notification';

@Component({
  selector: 'app-gis-map',
  imports: [],
  templateUrl: './gis-map.html',
  styleUrl: './gis-map.scss',
})
export class GisMap implements AfterViewInit, OnDestroy {
  private notification = inject(NotificationService);

  @ViewChild('mapContainer')
  private mapContainer!: ElementRef<HTMLDivElement>;
  private map?: Map;
  private markers: maplibregl.Marker[] = [];

  // اخرین نقطه  کلیک شده رو ذخیره میکنه
  selectedPoint = signal<{
    latitude: number;
    longitude: number;
    title: string;
    description: string;
  } | null>(null);

  //فهرست نقاط ثبت‌ شده
  savedPoints = signal<
    {
      id: number;
      latitude: number;
      longitude: number;
      title: string;
      description: string;
    }[]
  >([]);

  editingPointId = signal<number | null>(null);

  ngAfterViewInit(): void {
    this.map = new maplibregl.Map({
      container: this.mapContainer.nativeElement,

      style: 'https://tiles.openfreemap.org/styles/liberty',

      center: [51.667, 32.6546],

      zoom: 12,
    });

    this.map.on('load', () => {
      console.log('Map loaded successfully');
    });

    this.map.on('error', (event) => {
      console.error('Map error:', event);
    });

    this.map.on('click', (event) => {
      const longitude = event.lngLat.lng;
      const latitude = event.lngLat.lat;
      this.editingPointId.set(null);
      this.selectedPoint.set({
        latitude,
        longitude,
        title: '',
        description: '',
      });

      const marker = new maplibregl.Marker({
        color: '#2563eb',
      })
        .setLngLat([longitude, latitude])
        .addTo(this.map!);

      this.markers.push(marker);

      console.log('مختصات:', latitude, longitude);
      console.log('اخرین نقطه  کلیک شده:', this.selectedPoint());
    });
  }

  public updatePoint(field: 'title' | 'description', value: string): void {
    this.selectedPoint.update((point) => {
      if (!point) return null;

      return {
        ...point,
        [field]: value,
      };
    });
  }

  public savePoint(): void {
    const point = this.selectedPoint();

    if (!point) return;
    this.goToPoint(point.latitude, point.longitude);
    if (!point.title.trim()) {
      this.notification.warning('لطفاً عنوان نقطه را وارد کنید.');
      return;
    }

    const editingId = this.editingPointId();

    if (editingId !== null) {
      this.savedPoints.update((points) =>
        points.map((p) => (p.id === editingId ? { ...p, ...point } : p)),
      );

      this.editingPointId.set(null);

      this.notification.success('اطلاعات نقطه با موفقیت ویرایش شد.');
    } else {
      this.savedPoints.update((points) => [
        ...points,
        {
          id: Date.now(),
          ...point,
        },
      ]);

      this.notification.success('نقطه با موفقیت ثبت شد.');
    }

    this.selectedPoint.set(null);
  }

  public goToPoint(latitude: number, longitude: number): void {
    this.map?.flyTo({
      center: [longitude, latitude],
      zoom: 16,
      essential: true,
    });
  }

  public deletePoint(id: number): void {
    this.savedPoints.update((points) => points.filter((point) => point.id !== id));
  }

  public editPoint(id: number): void {
    const point = this.savedPoints().find((p) => p.id === id);

    if (!point) return;

    this.editingPointId.set(id);

    this.selectedPoint.set({
      latitude: point.latitude,
      longitude: point.longitude,
      title: point.title,
      description: point.description,
    });
  }
  ngOnDestroy(): void {
    this.map?.remove();
  }
}
