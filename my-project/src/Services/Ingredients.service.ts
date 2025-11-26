import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core"; 
import { Observable } from "rxjs"
import { Ingredients } from "../Interface/Ingredients.interface";


@Injectable ({providedIn: 'root'})

export class IngredientsService{
url:string="https://localhost:7076/api/Ingredients"


constructor(private http:HttpClient){}

get():Observable<Ingredients[]>{
   return this.http.get<Ingredients[]>(this.url);
}

post(ingredients: Ingredients):Observable<Ingredients>{
return this.http.post<Ingredients>(this.url,ingredients);
}

}