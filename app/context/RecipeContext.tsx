"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { GetRecipesQuery } from "@/src/generated/graphql";

const GET_RECIPES_QUERY = `
    query GetRecipes {
        getRecipes {
            recipeName
            foodCategory
            ingredients {
                name
                quantity
                unit
                preparation
            }
            instructions {
                step
                description
                duration
                temperature
            }
            macros {
                carbohydrates
                fats
                protein
            }
        }
    }
`;

interface RecipeContextType {
    recipes: GetRecipesQuery['getRecipes'];
    selectedRecipe: GetRecipesQuery['getRecipes'][0] | null;
    setSelectedRecipe: (recipe: GetRecipesQuery['getRecipes'][0] | null) => void;
    searchRecipes: (searchTerm: string) => GetRecipesQuery['getRecipes'];
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

export function RecipeProvider({ children }: { children: ReactNode }) {
    const [recipes, setRecipes] = useState<GetRecipesQuery['getRecipes']>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedRecipe, setSelectedRecipe] = useState<GetRecipesQuery['getRecipes'][0] | null>(null);

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                setLoading(true);
                setError(null);

                const res = await fetch(process.env.NEXT_PUBLIC_GRAPHQL_URL!, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        query: GET_RECIPES_QUERY,
                    }),
                });

                if (!res.ok) {
                    throw new Error("Failed to fetch recipes");
                }

                const data = await res.json();

                if (data.errors) {
                    throw new Error(data.errors[0].message);
                }

                setRecipes(data.data.getRecipes);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchRecipes();
    }, []);

    const searchRecipes = (searchTerm: string) => {
        if (!searchTerm.trim()) return recipes;

        const term = searchTerm.toLowerCase();
        return recipes.filter(recipe => {
            return (
                recipe.recipeName.toLowerCase().includes(term) ||
                recipe.foodCategory.toLowerCase().includes(term) ||
                recipe.ingredients.some(ingredient =>
                    ingredient.name.toLowerCase().includes(term)
                ) ||
                recipe.instructions.some(instruction =>
                    instruction.description.toLowerCase().includes(term)
                )
            );
        });
    };

    return (
        <RecipeContext.Provider value={{
            recipes,
            selectedRecipe,
            setSelectedRecipe,
            searchRecipes
        }}>
            {children}
        </RecipeContext.Provider>
    );
}

export function useRecipeContext() {
    const context = useContext(RecipeContext);
    if (context === undefined) {
        throw new Error('useRecipeContext must be used within a RecipeProvider');
    }
    return context;
}