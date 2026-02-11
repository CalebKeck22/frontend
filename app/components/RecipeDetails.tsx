import { Clock, CookingPot, ChefHat, Thermometer, ChevronDown } from "lucide-react";
import { GetRecipesQuery } from "@/src/generated/graphql";
import { useState } from "react";

interface RecipeDetailsProps {
    recipe: GetRecipesQuery['getRecipes'][0];
}

export default function RecipeDetails({ recipe }: RecipeDetailsProps) {
    const [servingMultiplier, setServingMultiplier] = useState(1);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const formatPreparation = (prep: string) => prep.toLowerCase().replace(/_/g, ' ');
    const formatUnit = (unit: string) => unit.toLowerCase();
    const formatCategory = (category: string) => category.charAt(0).toUpperCase() + category.slice(1).toLowerCase()

    const scaleQuantity = (quantity: number) => {
        const scaled = quantity * servingMultiplier;
        return Math.round(scaled * 100) / 100;
    };

    const scalingOptions = [
        { value: 0.5, label: 'Half Recipe' },
        { value: 1, label: 'Original Recipe' },
        { value: 2, label: 'Double Recipe' },
    ];

    const currentOption = scalingOptions.find(opt => opt.value === servingMultiplier);

    return (
        <div className="page-container recipe-details-container content-wrapper">
            {/* Header */}
            <div className="recipe-header-section">
                <div className="hero-card">
                    <div className="recipe-header-content">
                        <div>
                            <h1 className="recipe-main-title">{recipe.recipeName}</h1>
                        </div>

                        {/* Modern Dropdown on the right side */}
                        <div className="recipe-header-right">
                            <div className="serving-dropdown-container">
                                <div
                                    className="serving-dropdown-trigger"
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                >
                                    <span className="serving-dropdown-text">
                                        {currentOption?.label}
                                    </span>
                                    <ChevronDown className={`serving-dropdown-icon ${dropdownOpen ? 'rotated' : ''}`} />
                                </div>

                                {dropdownOpen && (
                                    <div className="serving-dropdown-menu">
                                        {scalingOptions.map((option) => (
                                            <div
                                                key={option.value}
                                                className={`serving-dropdown-item ${servingMultiplier === option.value ? 'active' : ''}`}
                                                onClick={() => {
                                                    setServingMultiplier(option.value);
                                                    setDropdownOpen(false);
                                                }}
                                            >
                                                {option.label}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <ChefHat className="recipe-header-icon" />
                        </div>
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
                    <div className="stat-value">{formatCategory(recipe.foodCategory)}</div>
                    <div className="stat-label">Category</div>
                </div>
            </div>

            <div className="recipe-sections-grid">
                {/* Ingredients - Apply scaling */}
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
                                                {scaleQuantity(ingredient.quantity)} {formatUnit(ingredient.unit)}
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
                                    <div
                                        key={index}
                                        className="instruction-item"
                                    >
                                        <div className="instruction-content">
                                            <div className="instruction-step-number">
                                                {instruction.step}
                                            </div>
                                            <div className="instruction-details">
                                                <p className="instruction-text">
                                                    {instruction.description}
                                                </p>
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