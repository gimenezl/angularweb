import { Component } from '@angular/core';
import { Router } from '@angular/router';
declare let alertify: any
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  constructor(private router: Router,) {
    //    alertify.success('Se creo con exito!!!.', 'delay', 1);
  }
  menu() {
    this.router.navigate(['dashboard']);
  }
}
