import { Component } from '@angular/core';
import { RecipeService } from '../../Services/Recipe.service';
import { Recipe } from '../../Interface/Recipe.interface';
import { FormsModule, NgModel } from '@angular/forms';
import { UserService } from '../../Services/User.service';
import { ImageService } from '../../Services/Image.service';
import { IngredientsForRecipeService } from '../../Services/IngredientsForRecipe.service';
import { IngredientsForRecipe } from '../../Interface/IngredientsForRecipe.interface';
import { Ingredients } from '../../Interface/Ingredients.interface';
import { IngredientsService } from '../../Services/Ingredients.service';
import {  RouterModule } from '@angular/router';
import { Router } from '@angular/router'
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-add-recipe',
  imports: [FormsModule,RouterModule,CommonModule],
  templateUrl: './add-recipe.component.html',
  styleUrl: './add-recipe.component.css'
})
export class AddRecipeComponent {
  constructor(private recipeService: RecipeService,private userService:UserService,
              private imageService:ImageService,private ingredientsService:IngredientsService,
              private ingregientsForRecipe:IngredientsForRecipeService,
            private router:Router) {  }
  recipeName: string = '';
  recipeDescription: string = '';
  defificultyLevel: number = 0;
  time: number = 0;
  quantity: number = 0;
  instructions: string = '';
  img: string = '';
  id:number=0;
  selectedFile: File | null = null;
  addNewIngredient: boolean = false;
  NewIngredientName: string = '';
  myDict: { [key: number]: string } = {};
  ingredientsName: Array<Ingredients> = [];
//   selectedIngredientCode: number | null = null;
// selectedIngredientQuantity: string = '';


  ngOnInit() {
  console.log(this.ingregientsForRecipe.url);
  
    this.id=this.userService.currentUser.id
    console.log(this.userService.currentUser);
    this.ingredientsService.get().subscribe({
      next: (ingredients:Ingredients[]) => {
        this.ingredientsName = ingredients.map(i => ({
          ...i,
          selected: false,
          amount: ''
        }));
      },
      error: (err) => {
        console.error('שגיאה בהבאת רשימת המרכיבים', err);
      }
    });
  }
  test(event:any):void{
   console.log(event)
}
  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.imageService.add(file).subscribe({
        next: (imageUrl) => {
          console.log('כתובת תמונה שהתקבלה:', imageUrl);
          this.img = imageUrl;
        },
        error: (err) => console.error('שגיאה בהעלאת תמונה', err)
      });
    }
  }
  addNewingredient(){
  this.addNewIngredient = true;
  }
  saveThisInFor(ing:Ingredients){
    this.myDict[ing.code] = ing.amount||'';
    console.log(this.myDict);
  }
  addIngredient() {
   const toAdd:Ingredients={code:0,name:this.NewIngredientName};
   debugger
   this.ingredientsService.post(toAdd).subscribe({
      next: (ingredient:Ingredients) => {
        console.log('המרכיב נוסף בהצלחה:', ingredient);
        this.ingredientsName.push(ingredient);
        this.NewIngredientName = '';
        this.addNewIngredient = false;
      },
      error: (err) => {
        console.error('שגיאה בהוספת מרכיב', err);
        alert('שגיאה בהוספת מרכיב');
      }
    });
  }

  onSubmit(){
    const recipe:Recipe ={
      code:0,
      name: this.recipeName,
      description: this.recipeDescription,
      difficultyLevel: this.defificultyLevel,
      time: this.time,
      img:this.img,
      quantity: this.quantity,
      instructions: this.instructions,
      codeUser: this.id
    };
    if(recipe.name=="" ||recipe.img=="" ||recipe.instructions==""||recipe.quantity==0){
      alert("יש להוסיף את כל הפריטים")
      return
    }
    this.recipeService.add(recipe).subscribe({
      next: (recipe) => {
        console.log('המתכון נוסף בהצלחה', recipe);
        alert('המתכון נוסף בהצלחה');
  
        this.ingregientsForRecipe.add(this.myDict, recipe.code).subscribe({
          next: (ingredientsForRecipe: IngredientsForRecipe[]) => {
            console.log('המרכיבים למתכון נוספו בהצלחה:', ingredientsForRecipe);
            this.router.navigate(['/']);

          },
          error: (err) => {
            console.error('שגיאה בהוספת מרכיבים למתכון', err);
            alert('שגיאה בהוספת מרכיבים למתכון');
          }
        });
      },
      error: (err) => {
        console.error('שגיאה', err);
        alert('שגיאה');
      }
    });
  }
}
