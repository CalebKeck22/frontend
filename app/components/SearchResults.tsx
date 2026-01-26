import { Clock, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { GetRecipesQuery } from "@/src/generated/graphql";

interface SearchResultsProps {
    recipes: GetRecipesQuery['getRecipes'];
    searchTerm: string;
    onRecipeSelect?: (recipe: GetRecipesQuery['getRecipes'][0]) => void;
}

export default function SearchResults({
    recipes,
    searchTerm,
    onRecipeSelect
}: SearchResultsProps) {
    if (!searchTerm.trim()) return null;

    if (recipes.length === 0) {
        return (
            <div className="search-results-container">
                <div className="search-results-content">
                    <div className="empty-state">
                        <p>No recipes found for "{searchTerm}"</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="search-results-container">
            <div className="search-results-content">
                <div className="search-results-header">
                    Found {recipes.length} recipe{recipes.length !== 1 ? 's' : ''} for "{searchTerm}"
                </div>
                <div className="search-results-list custom-scrollbar">
                    {recipes.map((recipe, index) => (
                        <div
                            key={index}
                            className="search-result-item"
                            onClick={() => onRecipeSelect?.(recipe)}
                        >
                            <h4 className="search-result-title">{recipe.recipeName}</h4>
                            <div className="search-result-meta">
                                <Badge variant="secondary">{recipe.foodCategory}</Badge>
                                <div className="search-result-details">
                                    <div className="search-result-detail">
                                        <Users className="search-result-icon" />
                                        {recipe.ingredients.length} ingredients
                                    </div>
                                    <div className="search-result-detail">
                                        <Clock className="search-result-icon" />
                                        {recipe.instructions.length} steps
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}