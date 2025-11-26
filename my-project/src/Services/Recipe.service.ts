import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Recipe } from "../Interface/Recipe.interface";
import { Observable } from "rxjs";

@Injectable({providedIn: "root"})

export class RecipeService {

    url:string="https://localhost:7076/api/Recipe"
    constructor(private http: HttpClient) { }
    GetAll():Observable<Recipe[]>{
      return this.http.get<Recipe[]>(this.url);
    }
    Get(code:number):Observable<Recipe>{
      return this.http.get<Recipe>(this.url+`/${code}`);
    }
    add(recipe:Recipe):Observable<Recipe>{
      return this.http.post<Recipe>(this.url, recipe);
    }
}