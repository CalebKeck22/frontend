import { useState, useEffect, useMemo } from "react";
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
        }
    }
`;

export const useRecipeSearch = () => {
    const [recipes, setRecipes] = useState<GetRecipesQuery['getRecipes']>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState("");

    // Fetch all recipes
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

    // Filter recipes based on search term
    const filteredRecipes = useMemo(() => {
        if (!searchTerm.trim()) {
            return recipes;
        }

        const term = searchTerm.toLowerCase();

        return recipes.filter(recipe => {
            // Search in recipe name
            if (recipe.recipeName.toLowerCase().includes(term)) {
                return true;
            }

            // Search in food category
            if (recipe.foodCategory.toLowerCase().includes(term)) {
                return true;
            }

            // Search in ingredients
            const hasMatchingIngredient = recipe.ingredients.some(ingredient =>
                ingredient.name.toLowerCase().includes(term)
            );
            if (hasMatchingIngredient) {
                return true;
            }

            // Search in instructions
            const hasMatchingInstruction = recipe.instructions.some(instruction =>
                instruction.description.toLowerCase().includes(term)
            );
            if (hasMatchingInstruction) {
                return true;
            }

            return false;
        });
    }, [recipes, searchTerm]);

    const search = (term: string) => {
        setSearchTerm(term);
    };

    const clearSearch = () => {
        setSearchTerm("");
    };

    return {
        recipes: filteredRecipes,
        allRecipes: recipes,
        loading,
        error,
        searchTerm,
        search,
        clearSearch,
        hasResults: filteredRecipes.length > 0,
        isSearching: searchTerm.trim().length > 0
    };
};