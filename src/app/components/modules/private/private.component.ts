import { Component } from "@angular/core";
import { NavbarComponent } from "../../shared/layout/navbar/navbar.component";
import { FooterComponent } from "../../shared/layout/footer/footer.component";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-private',
  standalone: true,
  imports: [
    NavbarComponent,
    FooterComponent,
    RouterOutlet,
  ],
  templateUrl: './private.component.html',
})

export class PrivateComponent {}
