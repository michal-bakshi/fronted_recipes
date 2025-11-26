import { identifierName } from '@angular/compiler';
import { Component, Input } from '@angular/core';
import { Recipe } from '../../Interface/Recipe.interface';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { RecipeService } from '../../Services/Recipe.service';
import { IngredientsForRecipeService } from '../../Services/IngredientsForRecipe.service';
import { IngredientsForRecipe } from '../../Interface/IngredientsForRecipe.interface';
import { Ingredients } from '../../Interface/Ingredients.interface';
import { IngredientsService } from '../../Services/Ingredients.service';

@Component({
  selector: 'app-more-details',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './more-details.component.html',
  styleUrl: './more-details.component.css'
})
export class MoreDetailsComponent {
  constructor(private route: ActivatedRoute,private recipeSrevice:RecipeService,
    private ingForRecipeService:IngredientsForRecipeService,private ingr:IngredientsService) {}

codeRecipe: number = 0;
currentRecipes: Recipe={code:0,
name:"",
description:"",
img:"",
difficultyLevel:1,
time:1,
quantity:0,
instructions:"",
codeUser:1}
ingredientsForRecipeList: IngredientsForRecipe[] = [];
allIngredients: Ingredients[] = []; 
mergedIngredients: { name: string, amount: string }[] = [];

ngOnInit() {
  this.codeRecipe = Number(this.route.snapshot.paramMap.get('code'));

  this.recipeSrevice.Get(this.codeRecipe).subscribe({
    next: (recipes: Recipe) => {
      this.currentRecipes = recipes;

  
      this.ingForRecipeService.Get(this.codeRecipe).subscribe({
        next: (ingredientsForRecipe: IngredientsForRecipe[]) => {
          this.ingredientsForRecipeList = ingredientsForRecipe;

          this.ingr.get().subscribe({
            next: (ingredients: Ingredients[]) => {
              this.allIngredients = ingredients;

             
              this.mergedIngredients = this.ingredientsForRecipeList.map(ifr => {
                const matched = this.allIngredients.find(i => i.code === ifr.ingredientCode);
                return {
                  name: matched ? matched.name : 'לא נמצא שם רכיב',
                  amount: ifr.amount
                };
              });
            }
          });
        }
      });
    }
  });
}
}
