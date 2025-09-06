import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import 'zone.js';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),                               // ✅ Routing
    provideClientHydration(withEventReplay()),           // ✅ SSR hydration
    provideHttpClient(),                                 // ✅ Enables HttpClient for API calls
    importProvidersFrom(ReactiveFormsModule)             // ✅ Enables formGroup, formControlName, etc.
  ]
};
