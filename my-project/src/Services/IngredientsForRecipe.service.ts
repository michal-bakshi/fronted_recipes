import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { IngredientsForRecipe } from "../Interface/IngredientsForRecipe.interface";
import { Observable } from "rxjs";


@Injectable({providedIn: "root"})
export class IngredientsForRecipeService {
url:string="https://localhost:7076/api/IngredientsForRecipe"
constructor(private http: HttpClient) { }
Get(code:number):Observable<IngredientsForRecipe[]>{
  return this.http.get<IngredientsForRecipe[]>(`${this.url}/${code}`);
}
add(dict: { [key: number]: string },code:number):Observable<IngredientsForRecipe[]>{
  return this.http.post<IngredientsForRecipe[]>(`${this.url}/${code}`, dict);
}

}