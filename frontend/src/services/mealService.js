// src/services/supabaseService.js
import { supabase } from '@/utils/supabaseClient';

// Example function to insert data
export const insertMealInfo = async (data) => {
    return await supabase
        .from('meals_specs') // Replace with your table name
        .insert([data]).select().single();
};

// Example function to fetch all Meals
export const fetchMealinfo = async ({ Meal_id }) => {
    return await supabase
        .from('meals_specs') // Replace with your table name
        .select('*').eq('Meal_id', Meal_id).single();
};

// Example function to update a Meal
export const updateMeal = async (id, updates) => {
    const { data, error } = await supabase
        .from('Meals') // Replace with your table name
        .update(updates)
        .match({ id });

    if (error) {
        console.error('Error updating data:', error.message);
        throw error; // Propagate the error
    }
    return data;
};

// Example function to delete a Meal
export const deleteMeal = async (id) => {
    const { data, error } = await supabase
        .from('Meals') // Replace with your table name
        .delete()
        .match({ id });

    if (error) {
        console.error('Error deleting data:', error.message);
        throw error; // Propagate the error
    }
    return data;
};
