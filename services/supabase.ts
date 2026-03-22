
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if config is provided
const isSupabaseConfigured = !!supabaseUrl && !!supabaseAnonKey;

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

const TABLE_NAME = 'portfolio_data';
const ROW_ID = 1; // We use a single row for the portfolio data

export const savePortfolioData = async (data: any) => {
  if (!supabase) {
    console.warn("Supabase not configured. Data not saved.");
    return false;
  }
  try {
    const { error } = await supabase
      .from(TABLE_NAME)
      .upsert({ id: ROW_ID, content: data });
    
    if (error) throw error;
    return true;
  } catch (error) {
    console.error("Error saving portfolio data to Supabase:", error);
    return false;
  }
};

export const loadPortfolioData = async () => {
  if (!supabase) {
    console.warn("Supabase not configured. Using local data.");
    return null;
  }
  try {
    const { data, error } = await supabase
      .from(TABLE_NAME)
      .select('content')
      .eq('id', ROW_ID)
      .single();
    
    if (error) {
      if (error.code === 'PGRST116') return null; // Row not found
      throw error;
    }
    return data.content;
  } catch (error) {
    console.error("Error loading portfolio data from Supabase:", error);
    return null;
  }
};
