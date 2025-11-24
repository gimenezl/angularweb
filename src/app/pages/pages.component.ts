import { Component, NgZone, OnDestroy, OnInit } from '@angular/core';

import { Util } from 'src/util/util';




@Component({
  selector: 'app-pages',
  templateUrl: './pages.component.html',
  styleUrls: ['./pages.component.scss']
})



export class PagesComponent  {



 sidebarOpen = false;

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar() {
    this.sidebarOpen = false;
  }

}
