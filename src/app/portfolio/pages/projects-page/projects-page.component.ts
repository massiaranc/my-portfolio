import { Component } from '@angular/core';
import { project } from '../../interfaces/project.interface';

@Component({
  selector: 'app-projects-page',
  imports: [],
  templateUrl: './projects-page.component.html'
})
export default class ProjectsPageComponent {
  projectsDone : project[] = [
    {
      title: 'Dataverse Chat',
      description: 'Desarrollo de SPA con rutas individuales para cada vista, interacción con las tarjetas de cócteles de manera individual o grupal utilizando AI. Incluye pruebas unitarias para código asíncrono con Jest.',
      img:"assets/img/dataverse.jpg" ,
      url:'https://el-recetario-de-la-bartender-dvc.vercel.app/',
      urlName:'El recetario de la bartender',
    },
    {
      title: 'Freelance Challenge',
      description: 'Proyecto que replica una página utilizando solo HTML y CSS.',
      img:'assets/img/freelance.jpg',
      img2:'assets/img/freelance-2.jpg',
      url:'https://start-bootstrap-seven.vercel.app/',
      urlName: 'Start Bootstrap',
    }
  ]
 }
