import { Routes } from '@angular/router';

import { NotFound } from './error-routing/not-found/not-found';
import { UncaughtError } from './error-routing/error/uncaught-error';
import { HomeComponent } from './home/home.component';
import { FeaturesComponent } from './features/features.component';
import { PricingComponent } from './pricing/pricing.component';
import { ContactComponent } from './contact/contact.component';
import { ChildViewComponent } from './child-view/child-view.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'error', component: UncaughtError },
  { path: 'home', component: HomeComponent, data: { text: 'Home' } },
  { path: 'features', component: FeaturesComponent, data: { text: 'Features' } },
  { path: 'pricing', component: PricingComponent, data: { text: 'Pricing' } },
  { path: 'contact', component: ContactComponent, data: { text: 'Contact' } },
  { path: 'child-view', component: ChildViewComponent, data: { text: 'Child-View' } },
  { path: '**', component: NotFound } // must always be last
];
