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
      icon:'fa-solid fa-star',
      label: 'Acerca de mí',
      route: '/principal/biography'
    },
    {
      icon:'fa-solid fa-paperclip',
      label: 'Proyectos',
      route: '/principal/projects'
    },
    {
      icon:'fa-solid fa-code',
      label: 'Lenguajes y herramientas',
      route: '/principal/tools'
    },
    {
      icon:'fa-solid fa-address-card',
      label: 'Contacto',
      route: '/principal/contact'
    }
  ];
 }
