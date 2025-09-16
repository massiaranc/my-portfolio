import {  Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';



interface MenuOption {
  icon: string
  label: string,
  route: string,
}

@Component({
  selector: 'side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  standalone: true,
  templateUrl: './side-menu-options.component.html',
})

export class SideMenuOptionsComponent {
  menuOptions: MenuOption[] = [
    {
      icon:'fa-solid fa-chart-line',
      label: 'Acerca de mí',
      route: '/principal/biography'
    },
    {
      icon:'fa-solid fa-magnifying-glass',
      label: 'Proyectos',
      route: '/principal/projects'
    },
    {
      icon:'fa-solid fa-magnifying-glass',
      label: 'Lenguajes y herramientas',
      route: '/principal/tools'
    }
  ];
 }
