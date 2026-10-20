import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://clxrjspoycymgjqveexk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNseHJqc3BveWN5bWdqcXZlZXhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIzNTY2MjMsImV4cCI6MjEwNzkzMjYyM30.u7V6cuzEYyvrQzWvZJZKxsLcFjQIPKeK6BiFTawLMTQ'; // Coloque aqui a sua chave anon completa do Supabase

export const supabase = createClient(supabaseUrl, supabaseAnonKey);