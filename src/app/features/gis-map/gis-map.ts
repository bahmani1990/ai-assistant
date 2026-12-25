import {
  Component,
  AfterViewInit,
  OnDestroy,
  ViewChild,
  ElementRef
} from '@angular/core';

import * as maplibregl from 'maplibre-gl';
import { Map } from 'maplibre-gl';

@Component({
  selector: 'app-gis-map',
  imports: [],
  templateUrl: './gis-map.html',
  styleUrl: './gis-map.scss'
})
export class GisMap implements AfterViewInit, OnDestroy {

  @ViewChild('mapContainer')
  private mapContainer!: ElementRef<HTMLDivElement>;

  private map?: Map;

  ngAfterViewInit(): void {
  this.map = new maplibregl.Map({
    container: this.mapContainer.nativeElement,

    style: 'https://tiles.openfreemap.org/styles/liberty',

    center: [51.6670, 32.6546],

    zoom: 12
  });
}

  ngOnDestroy(): void {
    this.map?.remove();
  }
}