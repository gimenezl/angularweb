import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import * as moment from 'moment';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'cafeteria tambo ';



  constructor(public router: Router) {

  }
  ngOnInit(): void {

  }

  shouldShowFooter(): boolean {
    // const hiddenRoutes = ['/login', '/auth', '/admin'];

    const hiddenRoutes = ['', '/login',];

    // Oculta si la URL comienza con alguna de las rutas definidas
    return !hiddenRoutes.some(route => this.router.url.startsWith(route));
  }
}
