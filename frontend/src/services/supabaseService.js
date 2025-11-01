// src/services/supabaseService.js
import { supabase } from '@/utils/supabaseClient';

// Example function to insert data
export const insertUserInfo = async (user) => {
    return await supabase
        .from('user_info') // Replace with your table name
        .upsert([user], { onConflict: ['id'] }).select().single();
};

// Example function to fetch all users
export const fetchUserinfo = async ({ user_id }) => {
    return await supabase
        .from('user_info') // Replace with your table name
        .select('*').eq('user_id', user_id).single();
};

// Example function to update a user
export const updateUser = async (id, updates) => {
    const { data, error } = await supabase
        .from('users') // Replace with your table name
        .update(updates)
        .match({ id });

    if (error) {
        console.error('Error updating data:', error.message);
        throw error; // Propagate the error
    }
    return data;
};

// Example function to delete a user
export const deleteUser = async (id) => {
    const { data, error } = await supabase
        .from('users') // Replace with your table name
        .delete()
        .match({ id });

    if (error) {
        console.error('Error deleting data:', error.message);
        throw error; // Propagate the error
    }
    return data;
};
