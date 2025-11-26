import { Component } from '@angular/core';
import { UserService } from '../../Services/User.service';
import { User } from '../../Interface/User.interface';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'

@Component({
  selector: 'app-login',
  imports: [ FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(private router:Router,private userService: UserService) {}
  email: string = '';
  password: string = '';

  loginFunc(){
    this.userService.get(this.email,this.password).subscribe({
      next: (user: User) => {
        if(user!=null){
        console.log('התחברות הצליחה', user);
        this.userService.currentUser = user;
        debugger
        this.userService.isLoggedIn = true;
        this.router.navigate(['/']);
        }
        else{
          alert("שם משתמש או סיסמא שגויים")
        }
      },
      error: (err) => {
        console.error('שגיאת התחברות', err);
      }
    })
  }
  
}
