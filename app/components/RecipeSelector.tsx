interface RecipeSelectorProps {
    recipes: Array<{ recipeName: string }>;
    selectedRecipe: string;
    onRecipeChange: (recipeName: string) => void;
    loading?: boolean;
}

export default function RecipeSelector({
    recipes,
    selectedRecipe,
    onRecipeChange,
    loading = false
}: RecipeSelectorProps) {
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        onRecipeChange(event.target.value);
    };

    return (
        <div className="w-full">
            <label
                htmlFor="recipe-select"
                className="block text-xl font-bold text-black mb-4"
            >
                Choose a recipe:
            </label>
            <select
                id="recipe-select"
                value={selectedRecipe}
                onChange={handleChange}
                disabled={loading}
                className="w-full p-4 text-lg border-2 border-amber-100 rounded-xl bg-white text-black focus:outline-none focus:border-black focus:ring-2 focus:ring-amber-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <option value="" className="text-gray-500">-- Select a Recipe --</option>
                {recipes.map((recipe, index) => (
                    <option key={index} value={recipe.recipeName} className="text-black">
                        {recipe.recipeName}
                    </option>
                ))}
            </select>
        </div>
    );
}