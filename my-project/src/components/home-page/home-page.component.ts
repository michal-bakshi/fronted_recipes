import { Component } from '@angular/core';
import { RecipeService } from '../../Services/Recipe.service';
import { Recipe } from '../../Interface/Recipe.interface';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router'
import { UppercaseRecipePipe } from '../../app/pipes/uppercase-recipe.pipe';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink,UppercaseRecipePipe],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {

  constructor(private recipeSrevice: RecipeService,private router:Router) { }
  recipes: Recipe[] = [];
 
  ngOnInit() {
    this.recipeSrevice.GetAll().subscribe({
      next: (recipes: Recipe[]) => {
        this.recipes = recipes;
        console.log(this.recipes);
      },
      error: (err) => {
        console.error('שגיאת התחברות', err);
      }
    })
  }
  
}
