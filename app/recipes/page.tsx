"use client";

import { ArrowLeft } from "lucide-react";
import { useRecipeContext } from "../context/RecipeContext";
import RecipeDetails from "../components/RecipeDetails";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function RecipePage() {
    const { recipes, loading, error, selectedRecipe, setSelectedRecipe } = useRecipeContext();

    if (loading) return <LoadingState />;
    if (error) return <ErrorState error={error} />;

    if (selectedRecipe) {
        return (
            <div>
                <div className="back-navigation">
                    <div className="back-nav-content">
                        <Button
                            variant="ghost"
                            onClick={() => setSelectedRecipe(null)}
                        >
                            <ArrowLeft style={{ height: '1rem', width: '1rem' }} />
                            Back to Recipes
                        </Button>
                    </div>
                </div>
                <RecipeDetails recipe={selectedRecipe} />
            </div>
        );
    }

    return (
        <div className="page-container content-wrapper">
            <div className="hero-section">
                <div className="hero-card">
                    <div className="hero-header">
                        <h1 className="hero-title">Recipe Collection</h1>
                        <p className="hero-subtitle">
                            Discover delicious recipes or use the search above to find something specific
                        </p>
                    </div>
                </div>
            </div>

            {recipes.length > 0 ? (
                <div className="recipe-grid">
                    {recipes.map((recipe, index) => (
                        <div
                            key={index}
                            className="recipe-card"
                            onClick={() => setSelectedRecipe(recipe)}
                        >
                            <div className="recipe-card-header">
                                <h3 className="recipe-card-title">{recipe.recipeName}</h3>
                                <Badge variant="secondary">{recipe.foodCategory}</Badge>
                            </div>
                            <div className="recipe-card-content">
                                <div className="recipe-card-meta">
                                    <span>{recipe.ingredients.length} ingredients</span>
                                    <span>{recipe.instructions.length} steps</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <h2 className="empty-state-title">No recipes found</h2>
                    <p className="empty-state-subtitle">
                        Try using the search bar to find recipes
                    </p>
                </div>
            )}
        </div>
    );
}