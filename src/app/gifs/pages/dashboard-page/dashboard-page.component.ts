import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenuHeaderComponent } from "@gifs/components/side-menu/side-menu-header/side-menu-header.component";
import { SideMenuOptionsComponent } from "@gifs/components/side-menu/side-menu-options/side-menu-options.component";
import { SearchService } from '@gifs/services/search.service';

@Component({
  selector: 'app-dashboard-page.component',
  imports: [RouterOutlet, SideMenuHeaderComponent, SideMenuOptionsComponent],
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.css']
})
export default class DashboardPageComponent {
  

  
  
}

