import { Component } from '@angular/core';
import { toolsXp } from '../../interfaces/toolsXp.interface';

@Component({
  selector: 'app-tools-page',
  imports: [],
  templateUrl: './tools-page.component.html'
})
export default class ToolsPageComponent {
  toolsXp :toolsXp [] = [
    {
      name:'fa-brands fa-js fa-3x'
    },
    {
      name:'fa-brands fa-angular w-100 fa-3x',
    },
    {
      name:'fa-brands fa-html5 fa-3x'
    },
    {
      name:'fa-brands fa-css3-alt fa-3x'
    },
    {
      name:'fa-brands fa-python fa-3x'
    },
    {
      name:'fa-brands fa-github fa-3x'
    }
  ]
 }
