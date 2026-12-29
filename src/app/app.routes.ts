import { Routes } from '@angular/router';

/**
 * The four menus of the site. Every page is its own lazy chunk, so the home
 * page never pays for the Shop's 3D viewer or the Info videos.
 */
const SUFFIX = ' — SPÜLBOY® India';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomePage),
    title: 'SPÜLBOY® India — manual glass washers made in Germany',
  },

  // Brand
  { path: 'brand', pathMatch: 'full', redirectTo: 'brand/history' },
  {
    path: 'brand/history',
    loadComponent: () => import('./pages/brand/history/history').then((m) => m.HistoryPage),
    title: 'Company history' + SUFFIX,
  },
  {
    path: 'brand/philosophy',
    loadComponent: () => import('./pages/brand/philosophy/philosophy').then((m) => m.PhilosophyPage),
    title: 'Philosophy' + SUFFIX,
  },
  {
    path: 'brand/india',
    loadComponent: () => import('./pages/brand/india/india').then((m) => m.IndiaPage),
    title: 'India vision & mission' + SUFFIX,
  },
  {
    path: 'brand/people',
    loadComponent: () => import('./pages/brand/people/people').then((m) => m.PeoplePage),
    title: 'People' + SUFFIX,
  },

  // Shop
  {
    path: 'shop',
    loadComponent: () => import('./pages/shop/shop-overview/shop-overview').then((m) => m.ShopOverviewPage),
    title: 'Shop' + SUFFIX,
  },
  {
    path: 'shop/nu-line',
    loadComponent: () => import('./pages/shop/line/line').then((m) => m.LinePage),
    data: { line: 'nu-line' },
    title: 'NU® Line' + SUFFIX,
  },
  {
    path: 'shop/classic-line',
    loadComponent: () => import('./pages/shop/line/line').then((m) => m.LinePage),
    data: { line: 'classic-line' },
    title: 'Classic Line' + SUFFIX,
  },
  {
    path: 'shop/nu-on-tour',
    loadComponent: () => import('./pages/shop/line/line').then((m) => m.LinePage),
    data: { line: 'nu-on-tour' },
    title: 'NU on Tour®' + SUFFIX,
  },
  {
    path: 'shop/consumables',
    loadComponent: () => import('./pages/shop/line/line').then((m) => m.LinePage),
    data: { line: 'consumables' },
    title: 'Consumables & spares' + SUFFIX,
  },
  // Old links: the NU® PORTABLE and NU® BUILT-IN pages were replaced by the NU® standard.
  { path: 'shop/nu-line/nu-portable', redirectTo: '/shop/nu-line/nu-standard' },
  { path: 'shop/nu-line/nu-built-in', redirectTo: '/shop/nu-line/nu-standard' },
  {
    path: 'shop/:line/:slug',
    loadComponent: () => import('./pages/shop/product/product').then((m) => m.ProductPage),
  },

  // Info
  { path: 'info', pathMatch: 'full', redirectTo: 'info/faq' },
  {
    path: 'info/faq',
    loadComponent: () => import('./pages/info/faq/faq').then((m) => m.FaqPage),
    title: 'FAQ' + SUFFIX,
  },
  {
    path: 'info/videos',
    loadComponent: () => import('./pages/info/videos/videos').then((m) => m.VideosPage),
    title: 'Product & video' + SUFFIX,
  },
  {
    path: 'info/certifications',
    loadComponent: () => import('./pages/info/certifications/certifications').then((m) => m.CertificationsPage),
    title: 'Certifications' + SUFFIX,
  },

  // Contact Us
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.ContactPage),
    title: 'Contact us' + SUFFIX,
  },

  { path: '**', redirectTo: '' },
];
