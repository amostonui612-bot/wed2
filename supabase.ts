import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface VendorApplication {
  id?: string
  business_name: string
  first_name: string
  last_name: string
  mobile: string
  email: string
  address: string
  website: string
  social_handles?: string
  first_year?: string
  primary_items?: string
  industry_category: string
  years_in_business: string
  ethnicity?: string
  booth_zone: string
  terms_accepted: boolean
  status?: string
  admin_notes?: string
  created_at?: string
  updated_at?: string
}

export const submitVendorApplication = async (applicationData: Partial<VendorApplication>) => {
  const { data, error } = await supabase
    .from('vendor_applications')
    .insert([applicationData])
    .select()
  return { data, error }
}

export const getApplicationStatus = async (email: string) => {
  const { data, error } = await supabase
    .from('vendor_applications')
    .select('status, created_at, business_name')
    .eq('email', email)
    .single()
  return { data, error }
}

export const signInAdmin = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  return { data, error }
}

export const getCurrentUser = async () => {
  const { data } = await supabase.auth.getUser()
  return data?.user ?? null
}

export const signOutAdmin = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export const getAllApplications = async () => {
  const { data, error } = await supabase
    .from('vendor_applications')
    .select('*')
    .order('created_at', { ascending: false })
  return { data, error }
}

export const searchApplications = async (query: string) => {
  const { data, error } = await supabase
    .from('vendor_applications')
    .select('*')
    .or(`business_name.ilike.%${query}%,email.ilike.%${query}%`)
    .order('created_at', { ascending: false })
  return { data, error }
}

export const updateApplicationStatus = async (id: string, status: string, admin_notes?: string) => {
  const updatePayload: Record<string, unknown> = { status }
  if (admin_notes !== undefined) updatePayload.admin_notes = admin_notes
  const { data, error } = await supabase
    .from('vendor_applications')
    .update(updatePayload)
    .eq('id', id)
    .select()
  return { data, error }
}

export const getDashboardStats = async () => {
  const { data, error } = await supabase.from('vendor_applications').select('status')
  if (error || !data) return { data: null, error }
  const stats = {
    total: data.length,
    pending: data.filter((a) => a.status === 'pending').length,
    approved: data.filter((a) => a.status === 'approved').length,
    rejected: data.filter((a) => a.status === 'rejected').length,
  }
  return { data: stats, error: null }
}
