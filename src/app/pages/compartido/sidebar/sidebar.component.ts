import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
 
 
  constructor() {
   
  }
  ngOnInit() {
   
  }
  closeMenu() {
    const toggle = document.getElementById('menu-toggle') as HTMLInputElement;
    if (toggle && toggle.checked) {
      toggle.checked = false;
    }
  }



}

