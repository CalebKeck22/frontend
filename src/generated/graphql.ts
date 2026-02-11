/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export enum CookMethod {
  AirFryer = 'AIR_FRYER',
  Grill = 'GRILL',
  None = 'NONE',
  Oven = 'OVEN',
  RiceCooker = 'RICE_COOKER',
  Stove = 'STOVE'
}

export type CreateRecipeInput = {
  cookMethod: CookMethod;
  cookTime: Scalars['Int']['input'];
  foodCategory: FoodCategory;
  ingredients: Array<IngredientsInput>;
  instructions: Array<InstructionInput>;
  macros: MacrosInput;
  prepTime: Scalars['Int']['input'];
  recipeName: Scalars['String']['input'];
  servings: Scalars['Int']['input'];
  tags: Array<Scalars['String']['input']>;
  totalCalories: Scalars['Float']['input'];
};

export type CreateUserInput = {
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  middleName?: InputMaybe<Scalars['String']['input']>;
};

export enum FoodCategory {
  Appetizer = 'APPETIZER',
  Breakfast = 'BREAKFAST',
  Dessert = 'DESSERT',
  Dinner = 'DINNER',
  Lunch = 'LUNCH',
  Protein = 'PROTEIN',
  Side = 'SIDE',
  Snack = 'SNACK'
}

export type Ingredients = {
  __typename?: 'Ingredients';
  name: Scalars['String']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  preparation: Preparation;
  quantity: Scalars['Float']['output'];
  unit: Unit;
};

export type IngredientsInput = {
  name: Scalars['String']['input'];
  notes?: InputMaybe<Scalars['String']['input']>;
  preparation: Preparation;
  quantity: Scalars['Float']['input'];
  unit: Unit;
};

export type Instruction = {
  __typename?: 'Instruction';
  description: Scalars['String']['output'];
  duration?: Maybe<Scalars['Int']['output']>;
  step: Scalars['Int']['output'];
  temperature?: Maybe<Scalars['Int']['output']>;
};

export type InstructionInput = {
  description: Scalars['String']['input'];
  duration?: InputMaybe<Scalars['Int']['input']>;
  step: Scalars['Int']['input'];
  temperature?: InputMaybe<Scalars['Int']['input']>;
};

export type Macros = {
  __typename?: 'Macros';
  carbohydrates: Scalars['Float']['output'];
  fats: Scalars['Float']['output'];
  protein: Scalars['Float']['output'];
};

export type MacrosInput = {
  carbohydrates: Scalars['Float']['input'];
  fats: Scalars['Float']['input'];
  protein: Scalars['Float']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createRecipe: Recipe;
  createUser: User;
  deleteRecipe: Recipe;
  deleteUser?: Maybe<User>;
  updateRecipe: Recipe;
  updateUser: User;
};


export type MutationCreateRecipeArgs = {
  input: CreateRecipeInput;
};


export type MutationCreateUserArgs = {
  input: CreateUserInput;
};


export type MutationDeleteRecipeArgs = {
  input: Scalars['String']['input'];
};


export type MutationDeleteUserArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUpdateRecipeArgs = {
  input: UpdateRecipeInput;
};


export type MutationUpdateUserArgs = {
  input: UpdateUserInput;
};

export enum Preparation {
  Beaten = 'BEATEN',
  Chopped = 'CHOPPED',
  Crushed = 'CRUSHED',
  Cubed = 'CUBED',
  Diced = 'DICED',
  Grated = 'GRATED',
  Ground = 'GROUND',
  Halved = 'HALVED',
  Mashed = 'MASHED',
  Melted = 'MELTED',
  Minced = 'MINCED',
  NotApplicable = 'NOT_APPLICABLE',
  Peeled = 'PEELED',
  Pureed = 'PUREED',
  Quartered = 'QUARTERED',
  Roasted = 'ROASTED',
  Sauteed = 'SAUTEED',
  Seeded = 'SEEDED',
  Shredded = 'SHREDDED',
  Sliced = 'SLICED',
  Softened = 'SOFTENED',
  Toasted = 'TOASTED',
  Trimmed = 'TRIMMED',
  Whole = 'WHOLE'
}

export type Query = {
  __typename?: 'Query';
  getRecipeByName: Recipe;
  getRecipes: Array<Recipe>;
  getUserById?: Maybe<User>;
  getUsers: Array<User>;
};


export type QueryGetRecipeByNameArgs = {
  recipeName: Scalars['String']['input'];
};


export type QueryGetUserByIdArgs = {
  id: Scalars['ID']['input'];
};

export type Recipe = {
  __typename?: 'Recipe';
  cookMethod: CookMethod;
  cookTime: Scalars['Int']['output'];
  foodCategory: FoodCategory;
  ingredients: Array<Ingredients>;
  instructions: Array<Instruction>;
  macros: Macros;
  prepTime: Scalars['Int']['output'];
  recipeName: Scalars['String']['output'];
  servings: Scalars['Int']['output'];
  tags: Array<Scalars['String']['output']>;
  totalCalories: Scalars['Float']['output'];
};

export enum Unit {
  Cloves = 'CLOVES',
  Cup = 'CUP',
  Gallon = 'GALLON',
  Gram = 'GRAM',
  Ounce = 'OUNCE',
  Pieces = 'PIECES',
  Pint = 'PINT',
  Pound = 'POUND',
  Quart = 'QUART',
  Stick = 'STICK',
  Tablespoon = 'TABLESPOON',
  Teaspoon = 'TEASPOON',
  Whole = 'WHOLE'
}

export type UpdateRecipeInput = {
  cookMethod?: InputMaybe<CookMethod>;
  cookTime?: InputMaybe<Scalars['Int']['input']>;
  foodCategory?: InputMaybe<FoodCategory>;
  ingredients?: InputMaybe<Array<IngredientsInput>>;
  instructions?: InputMaybe<Array<InstructionInput>>;
  macros?: InputMaybe<MacrosInput>;
  newRecipeName?: InputMaybe<Scalars['String']['input']>;
  prepTime?: InputMaybe<Scalars['Int']['input']>;
  recipeName: Scalars['String']['input'];
  servings?: InputMaybe<Scalars['Int']['input']>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  totalCalories?: InputMaybe<Scalars['Float']['input']>;
};

export type UpdateUserInput = {
  firstName?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['String']['input'];
  lastName?: InputMaybe<Scalars['String']['input']>;
  middleName?: InputMaybe<Scalars['String']['input']>;
};

export type User = {
  __typename?: 'User';
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  lastName: Scalars['String']['output'];
  middleName?: Maybe<Scalars['String']['output']>;
};

export type GetRecipesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetRecipesQuery = { __typename?: 'Query', getRecipes: Array<{ __typename?: 'Recipe', recipeName: string, foodCategory: FoodCategory, ingredients: Array<{ __typename?: 'Ingredients', name: string, quantity: number, unit: Unit, preparation: Preparation }>, instructions: Array<{ __typename?: 'Instruction', step: number, description: string, duration?: number | null, temperature?: number | null }> }> };


export const GetRecipesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetRecipes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getRecipes"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"recipeName"}},{"kind":"Field","name":{"kind":"Name","value":"foodCategory"}},{"kind":"Field","name":{"kind":"Name","value":"ingredients"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"quantity"}},{"kind":"Field","name":{"kind":"Name","value":"unit"}},{"kind":"Field","name":{"kind":"Name","value":"preparation"}}]}},{"kind":"Field","name":{"kind":"Name","value":"instructions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"step"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"duration"}},{"kind":"Field","name":{"kind":"Name","value":"temperature"}}]}}]}}]}}]} as unknown as DocumentNode<GetRecipesQuery, GetRecipesQueryVariables>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export enum CookMethod {
  AirFryer = 'AIR_FRYER',
  Grill = 'GRILL',
  None = 'NONE',
  Oven = 'OVEN',
  RiceCooker = 'RICE_COOKER',
  Stove = 'STOVE'
}

export type CreateRecipeInput = {
  cookMethod: CookMethod;
  cookTime: Scalars['Int']['input'];
  foodCategory: FoodCategory;
  ingredients: Array<IngredientsInput>;
  instructions: Array<InstructionInput>;
  macros: MacrosInput;
  prepTime: Scalars['Int']['input'];
  recipeName: Scalars['String']['input'];
  servings: Scalars['Int']['input'];
  tags: Array<Scalars['String']['input']>;
  totalCalories: Scalars['Float']['input'];
};

export type CreateUserInput = {
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  middleName?: InputMaybe<Scalars['String']['input']>;
};

export enum FoodCategory {
  Appetizer = 'APPETIZER',
  Breakfast = 'BREAKFAST',
  Dessert = 'DESSERT',
  Dinner = 'DINNER',
  Lunch = 'LUNCH',
  Protein = 'PROTEIN',
  Side = 'SIDE',
  Snack = 'SNACK'
}

export type Ingredients = {
  __typename?: 'Ingredients';
  name: Scalars['String']['output'];
  notes?: Maybe<Scalars['String']['output']>;
  preparation: Preparation;
  quantity: Scalars['Float']['output'];
  unit: Unit;
};

export type IngredientsInput = {
  name: Scalars['String']['input'];
  notes?: InputMaybe<Scalars['String']['input']>;
  preparation: Preparation;
  quantity: Scalars['Float']['input'];
  unit: Unit;
};

export type Instruction = {
  __typename?: 'Instruction';
  description: Scalars['String']['output'];
  duration?: Maybe<Scalars['Int']['output']>;
  step: Scalars['Int']['output'];
  temperature?: Maybe<Scalars['Int']['output']>;
};

export type InstructionInput = {
  description: Scalars['String']['input'];
  duration?: InputMaybe<Scalars['Int']['input']>;
  step: Scalars['Int']['input'];
  temperature?: InputMaybe<Scalars['Int']['input']>;
};

export type Macros = {
  __typename?: 'Macros';
  carbohydrates: Scalars['Float']['output'];
  fats: Scalars['Float']['output'];
  protein: Scalars['Float']['output'];
};

export type MacrosInput = {
  carbohydrates: Scalars['Float']['input'];
  fats: Scalars['Float']['input'];
  protein: Scalars['Float']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createRecipe: Recipe;
  createUser: User;
  deleteRecipe: Recipe;
  deleteUser?: Maybe<User>;
  updateRecipe: Recipe;
  updateUser: User;
};


export type MutationCreateRecipeArgs = {
  input: CreateRecipeInput;
};


export type MutationCreateUserArgs = {
  input: CreateUserInput;
};


export type MutationDeleteRecipeArgs = {
  input: Scalars['String']['input'];
};


export type MutationDeleteUserArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUpdateRecipeArgs = {
  input: UpdateRecipeInput;
};


export type MutationUpdateUserArgs = {
  input: UpdateUserInput;
};

export enum Preparation {
  Beaten = 'BEATEN',
  Chopped = 'CHOPPED',
  Crushed = 'CRUSHED',
  Cubed = 'CUBED',
  Diced = 'DICED',
  Grated = 'GRATED',
  Ground = 'GROUND',
  Halved = 'HALVED',
  Mashed = 'MASHED',
  Melted = 'MELTED',
  Minced = 'MINCED',
  NotApplicable = 'NOT_APPLICABLE',
  Peeled = 'PEELED',
  Pureed = 'PUREED',
  Quartered = 'QUARTERED',
  Roasted = 'ROASTED',
  Sauteed = 'SAUTEED',
  Seeded = 'SEEDED',
  Shredded = 'SHREDDED',
  Sliced = 'SLICED',
  Softened = 'SOFTENED',
  Toasted = 'TOASTED',
  Trimmed = 'TRIMMED',
  Whole = 'WHOLE'
}

export type Query = {
  __typename?: 'Query';
  getRecipeByName: Recipe;
  getRecipes: Array<Recipe>;
  getUserById?: Maybe<User>;
  getUsers: Array<User>;
};


export type QueryGetRecipeByNameArgs = {
  recipeName: Scalars['String']['input'];
};


export type QueryGetUserByIdArgs = {
  id: Scalars['ID']['input'];
};

export type Recipe = {
  __typename?: 'Recipe';
  cookMethod: CookMethod;
  cookTime: Scalars['Int']['output'];
  foodCategory: FoodCategory;
  ingredients: Array<Ingredients>;
  instructions: Array<Instruction>;
  macros: Macros;
  prepTime: Scalars['Int']['output'];
  recipeName: Scalars['String']['output'];
  servings: Scalars['Int']['output'];
  tags: Array<Scalars['String']['output']>;
  totalCalories: Scalars['Float']['output'];
};

export enum Unit {
  Cloves = 'CLOVES',
  Cup = 'CUP',
  Gallon = 'GALLON',
  Gram = 'GRAM',
  Ounce = 'OUNCE',
  Pieces = 'PIECES',
  Pint = 'PINT',
  Pound = 'POUND',
  Quart = 'QUART',
  Stick = 'STICK',
  Tablespoon = 'TABLESPOON',
  Teaspoon = 'TEASPOON',
  Whole = 'WHOLE'
}

export type UpdateRecipeInput = {
  cookMethod?: InputMaybe<CookMethod>;
  cookTime?: InputMaybe<Scalars['Int']['input']>;
  foodCategory?: InputMaybe<FoodCategory>;
  ingredients?: InputMaybe<Array<IngredientsInput>>;
  instructions?: InputMaybe<Array<InstructionInput>>;
  macros?: InputMaybe<MacrosInput>;
  newRecipeName?: InputMaybe<Scalars['String']['input']>;
  prepTime?: InputMaybe<Scalars['Int']['input']>;
  recipeName: Scalars['String']['input'];
  servings?: InputMaybe<Scalars['Int']['input']>;
  tags?: InputMaybe<Array<Scalars['String']['input']>>;
  totalCalories?: InputMaybe<Scalars['Float']['input']>;
};

export type UpdateUserInput = {
  firstName?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['String']['input'];
  lastName?: InputMaybe<Scalars['String']['input']>;
  middleName?: InputMaybe<Scalars['String']['input']>;
};

export type User = {
  __typename?: 'User';
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  lastName: Scalars['String']['output'];
  middleName?: Maybe<Scalars['String']['output']>;
};

export type GetRecipesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetRecipesQuery = { __typename?: 'Query', getRecipes: Array<{ __typename?: 'Recipe', recipeName: string, foodCategory: FoodCategory, ingredients: Array<{ __typename?: 'Ingredients', name: string, quantity: number, unit: Unit, preparation: Preparation }>, instructions: Array<{ __typename?: 'Instruction', step: number, description: string, duration?: number | null, temperature?: number | null }> }> };
