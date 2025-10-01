// src/services/contentService.js
import { supabase } from '../lib/supabase';

export const contentService = {
  // Get all content for current user
  async getContent() {
    const { data, error } = await supabase
      .from('content')
      .select('*')
      .order('play_order', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Add new content
  async addContent(contentData) {
    const { data, error } = await supabase
      .from('content')
      .insert([contentData])
      .select();
    
    if (error) throw error;
    return data[0];
  },

  // Update content
  async updateContent(id, updates) {
    const { data, error } = await supabase
      .from('content')
      .update(updates)
      .eq('id', id)
      .select();
    
    if (error) throw error;
    return data[0];
  },

  // Delete content
  async deleteContent(id) {
    const { error } = await supabase
      .from('content')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
  }
};