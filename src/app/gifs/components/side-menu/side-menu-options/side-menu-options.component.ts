import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
interface SideMenuOptionsProps {
  icon: string;
  label: string;
  sublabels: string;
  route: string;
}
@Component({
  selector: 'app-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu-options.component.html',
  styleUrl: './side-menu-options.component.css'
})
export class SideMenuOptionsComponent {
  menuOptions: SideMenuOptionsProps[] = [
    {
      icon: 'fa-solid fa-fire',
      label: 'Trending',
      sublabels: 'Main page',
      route: '/dashboard/trending'
    },
    {
      icon: 'fa-solid fa-magnifying-glass',
      label: 'Search',
      sublabels: 'Find gifs',
      route: '/dashboard/search'
    },
  ];

}
