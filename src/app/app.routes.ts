import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: 'principal',
    loadComponent: () =>
      import('./portfolio/pages/principal-page/principal-page.component'),
    children:[
      {
        path: 'biography',
        loadComponent: () =>
          import('./portfolio/pages/biography-page/biography-page.component')
      },
      {
        path: 'projects',
        loadComponent: () =>
          import('./portfolio/pages/projects-page/projects-page.component')
      },
      {
        path: 'tools',
        loadComponent: () =>
          import('./portfolio/pages/tools-page/tools-page.component')
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./portfolio/pages/contact-page/contact-page.component')
      },
      {
        path: '**',
        redirectTo: 'biography'
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'principal'
  }
];
