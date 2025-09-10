import React from "react";

export type Recipe = {
    id: number;
    name: string;
    ingredients: string[];
    instructions: string[];
    prepTimeMinutes: number;
    cookTimeMinutes: number;
    servings: number;
    difficulty: string;
    cuisine: string;
    caloriesPerServing: number;
    tags: string[];
    userId: number;
    image: string;
    rating: number;
    reviewCount: number;
    mealType: string[];
};

interface RecipeCardProps {
    recipe: Recipe;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
    return (
        <div
            style={{
                maxWidth: "350px",
                borderRadius: "12px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                overflow: "hidden",
                fontFamily: "sans-serif",
            }}
        >
            <img
                src={recipe.image}
                alt={recipe.name}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div style={{ padding: "16px" }}>
                <h2 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "8px" }}>
                    {recipe.name}
                </h2>
                <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "8px" }}>
                    {recipe.cuisine} • {recipe.difficulty}
                </p>
                <p style={{ fontSize: "0.9rem", marginBottom: "8px" }}>
                    ⏱ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} mins • 🍽 {recipe.servings} servings
                </p>
                <p style={{ fontSize: "0.85rem", color: "#444", marginBottom: "12px" }}>
                    {recipe.ingredients.join(", ")}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "#eab308", fontSize: "0.9rem" }}>
            ⭐ {recipe.rating} ({recipe.reviewCount})
          </span>
                    <button
                        style={{
                            background: "#2563eb",
                            color: "white",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            border: "none",
                            cursor: "pointer",
                        }}
                    >
                        View Recipe
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RecipeCard;
