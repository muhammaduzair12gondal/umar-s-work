import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ncahhumzyrziuzjpxkeu.supabase.co'
const supabaseAnonKey = 'sb_publishable_ds0He9aGOHnKiG89248Kwg_AnOG4fNn'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
