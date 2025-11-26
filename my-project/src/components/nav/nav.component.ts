import { Component } from '@angular/core';
import { User } from '../../Interface/User.interface';
import { UserService } from '../../Services/User.service';
import { RouterLink, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
  
  constructor(private userService: UserService) {}
  
  getIsLoggedIn() {
  return this.userService.isLoggedIn;
}


}
