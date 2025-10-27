<template>
    <div class="container-md my-5 py-5">
        <div class="recipe__title text-center">
            <h2>All Recipe</h2>
            <p style="font-size: 15px">
                Find and share everyday cooking inspiration on
            </p>
        </div>
        <RecipeList :recipes="recipeList"/>
    </div>
</template>
<script setup>
    import RecipeList from '../recipe/RecipeList.vue';
    import RECIPE_DATA from '../../recipe.js'
    const recipeList = RECIPE_DATA
</script>