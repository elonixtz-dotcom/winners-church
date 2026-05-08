import { supabase } from './supabase';
import type { Database } from './supabase';

type Tables = Database['public']['Tables'];

// Project Outreach
export const getProjectOutreach = async () => {
  const { data, error } = await supabase
    .from('project_outreach')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
};

export const updateProjectProgress = async (id: string, progress: number) => {
  const { data, error } = await supabase
    .from('project_outreach')
    .update({ current_progress: progress, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// Daily Bread
export const getDailyBread = async () => {
  const { data, error } = await supabase
    .from('daily_bread')
    .select('*')
    .order('date_published', { ascending: false })
    .limit(1)
    .single();
  
  if (error && error.code !== 'PGRST116') throw error;
  return data;
};

export const getDailyBreadList = async (limit = 10) => {
  const { data, error } = await supabase
    .from('daily_bread')
    .select('*')
    .order('date_published', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return data;
};

// Sermons
export const getSermons = async (limit = 10) => {
  const { data, error } = await supabase
    .from('sermons')
    .select('*')
    .order('date_preached', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return data;
};

export const getSermonById = async (id: string) => {
  const { data, error } = await supabase
    .from('sermons')
    .select('*')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data;
};

export const incrementSermonViews = async (id: string) => {
  const { data, error } = await supabase.rpc('increment_views', { sermon_id: id });
  
  if (error) throw error;
  return data;
};

// Events
export const getEvents = async (limit = 10) => {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('event_date', { ascending: true })
    .limit(limit);
  
  if (error) throw error;
  return data;
};

export const getFeaturedEvents = async () => {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('is_featured', true)
    .order('event_date', { ascending: true });
  
  if (error) throw error;
  return data;
};

export const getUpcomingEvents = async (limit = 5) => {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .gte('event_date', new Date().toISOString())
    .order('event_date', { ascending: true })
    .limit(limit);
  
  if (error) throw error;
  return data;
};

// Testimonies
export const getApprovedTestimonies = async (limit = 10) => {
  const { data, error } = await supabase
    .from('testimonies')
    .select('*, users(full_name)')
    .eq('is_approved', true)
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return data;
};

export const createTestimony = async (testimony: {
  title: string;
  content: string;
  user_id?: string;
}) => {
  const { data, error } = await supabase
    .from('testimonies')
    .insert([testimony])
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// Donations
export const createDonation = async (donation: {
  amount: number;
  donation_type?: string;
  payment_method?: string;
  transaction_id?: string;
  user_id?: string;
}) => {
  const { data, error } = await supabase
    .from('donations')
    .insert([donation])
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const getUserDonations = async (userId: string) => {
  const { data, error } = await supabase
    .from('donations')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
};

// Users
export const createUser = async (user: {
  email: string;
  full_name?: string;
  phone?: string;
  location?: string;
}) => {
  const { data, error } = await supabase
    .from('users')
    .insert([user])
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const getUserByEmail = async (email: string) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single();
  
  if (error && error.code !== 'PGRST116') throw error;
  return data;
};

export const updateUser = async (id: string, updates: Partial<Tables['users']['Update']>) => {
  const { data, error } = await supabase
    .from('users')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};
