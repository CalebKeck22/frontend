"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, ChefHat } from "lucide-react";
import { useRecipeContext } from "../context/RecipeContext";
import SearchResults from "./SearchResults";
import { GetRecipesQuery } from "@/src/generated/graphql";

export default function Navbar() {
    const [searchInput, setSearchInput] = useState("");
    const [showResults, setShowResults] = useState(false);
    const [searchResults, setSearchResults] = useState<GetRecipesQuery['getRecipes']>([]);
    const router = useRouter();
    const searchRef = useRef<HTMLDivElement>(null);

    const { loading, searchRecipes, setSelectedRecipe } = useRecipeContext();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchInput(value);

        if (value.trim()) {
            const results = searchRecipes(value.trim());
            setSearchResults(results);
            setShowResults(true);
        } else {
            setSearchResults([]);
            setShowResults(false);
        }
    };

    const handleRecipeSelect = (recipe: GetRecipesQuery['getRecipes'][0]) => {
        setSelectedRecipe(recipe);
        setSearchInput("");
        setSearchResults([]);
        setShowResults(false);
        router.push('/recipes');
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowResults(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <nav className="main-navbar">
            <div className="navbar-content">
                <div
                    className="brand-logo"
                    onClick={() => {
                        setSelectedRecipe(null);
                        router.push('/recipes');
                    }}
                >
                    <ChefHat className="brand-icon" />
                    <span className="brand-text">Keck's Recipes</span>
                </div>

                <div className="search-section" ref={searchRef}>
                    <div className="search-input-wrapper">
                        <Search className="search-input-icon" />
                        <input
                            type="text"
                            placeholder="Search recipes..."
                            value={searchInput}
                            onChange={handleInputChange}
                            className="search-input"
                            disabled={loading}
                        />

                        {showResults && !loading && (
                            <SearchResults
                                recipes={searchResults}
                                searchTerm={searchInput}
                                onRecipeSelect={handleRecipeSelect}
                            />
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}