import React, { useEffect } from "react";
import { useState } from "react";

function RecipeFinder(){
    
    const [query, setQuery] = useState("");
    const [recipes, setRecipes] = useState();
    const [loading, setLoading] = useState(false);
    const [searchedRecipe, setSearchedRecipe] = useState(null);

    async function searchFuntion(){
        if(!query){
            setRecipes([]);
            return;
        }

        setLoading(true);

        try{
            const response = await fetch(`https://dummyjson.com/recipes/search?q=${query}`);
            const data = await response.json();
            console.log(data.recipes);
            setRecipes(data.recipes);
        }catch(e){
            console.error("failed to fetch", e);
        }finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        if(!query){
            setRecipes([]);
            setSearchedRecipe(null);
            setLoading(false);
            return;
        }

        const timer = setTimeout(()=>{
            searchFuntion();
        }, 500)

        return() => clearTimeout(timer);
    }, [query])

    function detailsFunction(id){
        let filteredRecipe = recipes.find(recipe => recipe.id === id);
        console.log(filteredRecipe);
        setSearchedRecipe(filteredRecipe);
        console.log(searchedRecipe);
        return filteredRecipe;
    }

    useEffect(()=>{
        if(searchedRecipe){
            const detailElement = document.querySelector(".recipe-details");
            if(detailElement){
                detailElement.scrollIntoView();
            }
        }
    },[searchedRecipe])

    return (
    <>
        <div className="container">
        <div className="sticky-header">
            <input 
                className="search-input" 
                value={query} 
                placeholder="Enter a recipe name" 
                onChange={(e) => setQuery(e.target.value)} 
            />

            {loading && <div className="loading-text">...Wait a sec, getting the food...</div>}

            <ul className="recipe-list"> 
                {recipes && recipes.map((recipe) => (
                <li 
                    key={recipe.id} 
                    className="recipe-list-item" 
                    onClick={() => detailsFunction(recipe.id)}
                >
                    {recipe.name}
                </li>
                ))}
                {recipes && recipes.length === 0 && !loading && (
                <div className="no-results">No recipes found !!! try something else</div>
                )}
            </ul>
        </div>

        {searchedRecipe && (
            <div key={searchedRecipe.id} className="recipe-details">
            <div className="details-header"> 
                <img src={searchedRecipe.image} alt={searchedRecipe.name} />
                <h3>{searchedRecipe.name}</h3>
            </div>

            <div className="details-content"> 
                <h4>Ingredients :-</h4>
                <ol className="ingredients-list"> 
                {searchedRecipe.ingredients && searchedRecipe.ingredients.map((ing, index) => (
                    <li key={index}>{ing}</li>
                ))}
                </ol>

                <h4>Instructions :-</h4>
                <ol className="instructions-list"> 
                {searchedRecipe.instructions && searchedRecipe.instructions.map((step, index) => (
                    <li key={index}>{step}</li>
                ))}
                </ol>
            </div>
            </div>
        )}
        </div>
    </>
    );
}

export default RecipeFinder;