import { Component, computed, effect, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SearchService } from '@gifs/services/search.service';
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
  searchService = inject(SearchService);
  historyRoutes = computed<SideMenuOptionsProps[]>(() => {
    return [...this.menuOptions, ...Object.keys(this.searchService.history())
      .map(key => ({
        icon: 'fa-solid fa-clock-rotate-left',
        label: key,
        sublabels: `${this.searchService.history()[key].length} gifs`,
        route: `/dashboard/history/${key}`
      }))];
  });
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
