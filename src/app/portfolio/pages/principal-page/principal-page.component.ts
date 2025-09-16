import { RouterOutlet } from '@angular/router';
import { Component } from '@angular/core';
import { SideMenuComponent } from "../../components/side-menu/side-menu.component";

@Component({
  selector: 'app-principal-page',
  imports: [RouterOutlet, SideMenuComponent],
  templateUrl: './principal-page.component.html'
})
export default class PrincipalPageComponent { }
