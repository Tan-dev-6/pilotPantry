import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_KEY } from "./config.js";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// INSERT: add one record to the table
export async function saveRecipe(record) {
  const result = await supabase.from("saved_recipes").insert(record);
  if (result.error) throw result.error;
}

// SELECT: get all records, newest first
export async function getSavedRecipes() {
  const result = await supabase
    .from("saved_recipes")
    .select("*")
    .order("created_at", { ascending: false });
  if (result.error) throw result.error;
  return result.data;
}
