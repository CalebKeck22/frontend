import { Clock, CookingPot, ChefHat, Thermometer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GetRecipesQuery } from "@/src/generated/graphql";

interface RecipeDetailsProps {
    recipe: GetRecipesQuery['getRecipes'][0];
}

export default function RecipeDetails({ recipe }: RecipeDetailsProps) {
    const formatPreparation = (prep: string) => prep.toLowerCase().replace(/_/g, ' ');
    const formatUnit = (unit: string) => unit.toLowerCase();

    return (
        <div className="page-container recipe-details-container content-wrapper">
            {/* Header */}
            <div className="recipe-header-section">
                <div className="hero-card">
                    <div className="recipe-header-content">
                        <div>
                            <h1 className="recipe-main-title">{recipe.recipeName}</h1>
                            <Badge variant="outline">{recipe.foodCategory}</Badge>
                        </div>
                        <ChefHat className="recipe-header-icon" />
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="stats-grid">
                <div className="stat-card">
                    <CookingPot className="stat-icon" />
                    <div className="stat-value">{recipe.ingredients.length}</div>
                    <div className="stat-label">Ingredients</div>
                </div>
                <div className="stat-card">
                    <Clock className="stat-icon" />
                    <div className="stat-value">{recipe.instructions.length}</div>
                    <div className="stat-label">Steps</div>
                </div>
                <div className="stat-card">
                    <ChefHat className="stat-icon" />
                    <div className="stat-value">{recipe.foodCategory}</div>
                    <div className="stat-label">Category</div>
                </div>
            </div>

            <div className="recipe-sections-grid">
                {/* Ingredients */}
                <div className="recipe-section">
                    <div className="recipe-section-header">
                        <h2 className="recipe-section-title">
                            <CookingPot className="section-title-icon" />
                            Ingredients
                        </h2>
                    </div>
                    <div className="recipe-section-content">
                        <div className="ingredients-list">
                            {recipe.ingredients.map((ingredient, index) => (
                                <div key={index} className="ingredient-item">
                                    <div className="ingredient-content">
                                        <span className="ingredient-name">{ingredient.name}</span>
                                        <div className="ingredient-details">
                                            <div className="ingredient-amount">
                                                {ingredient.quantity} {formatUnit(ingredient.unit)}
                                            </div>
                                            <div className="ingredient-preparation">
                                                {formatPreparation(ingredient.preparation)}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Instructions */}
                <div className="recipe-section">
                    <div className="recipe-section-header">
                        <h2 className="recipe-section-title">
                            <ChefHat className="section-title-icon" />
                            Instructions
                        </h2>
                    </div>
                    <div className="recipe-section-content">
                        <div className="instructions-list">
                            {recipe.instructions
                                .sort((a, b) => a.step - b.step)
                                .map((instruction, index) => (
                                    <div key={index} className="instruction-item">
                                        <div className="instruction-content">
                                            <div className="instruction-step-number">
                                                {instruction.step}
                                            </div>
                                            <div className="instruction-details">
                                                <p className="instruction-text">
                                                    {instruction.description}
                                                </p>
                                                {(instruction.duration || instruction.temperature) && (
                                                    <div className="instruction-badges">
                                                        {instruction.duration && (
                                                            <Badge variant="outline">
                                                                <Clock style={{ height: '0.75rem', width: '0.75rem', marginRight: '0.25rem' }} />
                                                                {instruction.duration} min
                                                            </Badge>
                                                        )}
                                                        {instruction.temperature && (
                                                            <Badge variant="outline">
                                                                <Thermometer style={{ height: '0.75rem', width: '0.75rem', marginRight: '0.25rem' }} />
                                                                {instruction.temperature}°F
                                                            </Badge>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}