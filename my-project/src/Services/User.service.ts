import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core"; 
import { catchError, Observable, throwError } from "rxjs"
import { User } from "../Interface/User.interface";


@Injectable ({providedIn: 'root'})


export class UserService{
url:string="https://localhost:7076/api/Uers"
currentUser:User={id:0,firstName:"",lastName:"",email:"",password:""}
isLoggedIn:boolean=false;



constructor(private http:HttpClient){}


get(email:string,password:string):Observable<User>{
return this.http.get<User>(`${this.url}`+`?email=${email}`+`&password=${password}`).pipe(
    catchError(error => {
      return throwError(error);
    })
  )};


post(user: User):Observable<User>{
return this.http.post<User>(this.url,user);
}

}