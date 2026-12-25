import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import '@fontsource/material-symbols-outlined';
import { setWorkerUrl } from 'maplibre-gl';

setWorkerUrl(
  new URL('maplibre-gl-worker.mjs', document.baseURI).href
);

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));