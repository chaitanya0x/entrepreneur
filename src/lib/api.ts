import { getSupabaseClient, isSupabaseConfigured } from './supabase.ts';
import type { SubmissionFormValues } from './validation.ts';
import type {
  ApprovalStatus,
  EntrepreneurSubmission,
  PublicIdea,
} from '../types/submission.ts';

export interface AdminStatusInfo {
  mode: 'supabase' | 'server';
  needsBootstrap: boolean;
  adminEmailHint?: string;
}

export interface AdminSession {
  mode: 'supabase' | 'server';
  token: string;
  email: string;
}

function normalizeInstagram(handle?: string): string | null {
  if (!handle) return null;
  const trimmed = handle.trim().replace(/^@+/, '');
  return trimmed ? `@${trimmed}` : null;
}

export async function submitEntrepreneurIdea(
  values: SubmissionFormValues
): Promise<{ id: string }> {
  const payload = {
    full_name: values.full_name.trim(),
    age: values.age ? Number(values.age) : null,
    email: values.email.trim().toLowerCase(),
    phone: values.phone.trim(),
    location: values.location.trim() || 'Eluru',
    instagram_username: normalizeInstagram(values.instagram_username),
    entrepreneur_status: values.entrepreneur_status,
    business_name: values.business_name?.trim() || null,
    industry: values.industry,
    business_idea: values.business_idea.trim(),
    problem_solved: values.problem_solved.trim(),
    idea_stage: values.idea_stage,
    looking_for: values.looking_for,
    additional_information: values.additional_information?.trim() || null,
  };

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient();
    if (!supabase) {
      throw new Error('Supabase client is unavailable.');
    }

    const { error } = await supabase.from('entrepreneur_submissions').insert([
      {
        ...payload,
        approval_status: 'pending',
      },
    ]);

    if (error) {
      throw new Error(error.message || 'Unable to save submission to Supabase.');
    }

    return { id: crypto.randomUUID() };
  }

  const res = await fetch('/api/submissions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, consent_confirmed: values.consent_confirmed }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Could not submit your idea. Please try again.');
  }

  return { id: data.id };
}

export async function fetchApprovedIdeas(): Promise<PublicIdea[]> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient();
    if (!supabase) return [];

    const { data, error } = await supabase.rpc('get_approved_entrepreneur_ideas');
    if (error) {
      throw new Error(error.message || 'Unable to load approved ideas.');
    }
    return (data as PublicIdea[]) || [];
  }

  const res = await fetch('/api/ideas');
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Unable to load approved ideas.');
  }
  return (data.ideas as PublicIdea[]) || [];
}

export async function getAdminStatus(): Promise<AdminStatusInfo> {
  if (isSupabaseConfigured) {
    return {
      mode: 'supabase',
      needsBootstrap: false,
    };
  }

  const res = await fetch('/api/admin/status');
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Unable to verify administrator configuration.');
  }
  return {
    mode: 'server',
    needsBootstrap: Boolean(data.needsBootstrap),
    adminEmailHint: data.adminEmailHint,
  };
}

export async function bootstrapAdminAccount(
  email: string,
  password: string
): Promise<AdminSession> {
  const res = await fetch('/api/admin/bootstrap', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Failed to initialize administrator account.');
  }
  return {
    mode: 'server',
    token: data.token,
    email: data.email,
  };
}

export async function loginAdmin(
  email: string,
  password: string
): Promise<AdminSession> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient();
    if (!supabase) {
      throw new Error('Supabase client is unavailable.');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error || !data.session || !data.user) {
      throw new Error(error?.message || 'Invalid administrator credentials.');
    }

    const { data: adminRecord, error: adminError } = await supabase
      .from('eec_admins')
      .select('user_id')
      .eq('user_id', data.user.id)
      .maybeSingle();

    if (adminError || !adminRecord) {
      await supabase.auth.signOut();
      throw new Error('This account does not have administrator permissions.');
    }

    return {
      mode: 'supabase',
      token: data.session.access_token,
      email: data.user.email || email,
    };
  }

  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Invalid credentials.');
  }

  return {
    mode: 'server',
    token: data.token,
    email: data.email,
  };
}

export async function restoreSupabaseAdminSession(): Promise<AdminSession | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data } = await supabase.auth.getSession();
  if (!data.session?.user) return null;

  const { data: adminRecord } = await supabase
    .from('eec_admins')
    .select('user_id')
    .eq('user_id', data.session.user.id)
    .maybeSingle();

  if (!adminRecord) return null;

  return {
    mode: 'supabase',
    token: data.session.access_token,
    email: data.session.user.email || 'Admin',
  };
}

export async function logoutAdminSession(mode: 'supabase' | 'server'): Promise<void> {
  if (mode === 'supabase') {
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
  }
}

export async function fetchAllSubmissions(
  session: AdminSession
): Promise<EntrepreneurSubmission[]> {
  if (session.mode === 'supabase') {
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error('Supabase client is unavailable.');

    const { data, error } = await supabase
      .from('entrepreneur_submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message || 'Failed to fetch submissions.');
    }
    return (data as EntrepreneurSubmission[]) || [];
  }

  const res = await fetch('/api/admin/submissions', {
    headers: {
      Authorization: `Bearer ${session.token}`,
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Failed to fetch submissions.');
  }
  return (data.submissions as EntrepreneurSubmission[]) || [];
}

export async function updateSubmissionStatus(
  session: AdminSession,
  id: string,
  approval_status: ApprovalStatus
): Promise<EntrepreneurSubmission> {
  if (session.mode === 'supabase') {
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error('Supabase client is unavailable.');

    const { data, error } = await supabase
      .from('entrepreneur_submissions')
      .update({ approval_status })
      .eq('id', id)
      .select('*')
      .single();

    if (error) {
      throw new Error(error.message || 'Failed to update submission status.');
    }
    return data as EntrepreneurSubmission;
  }

  const res = await fetch(`/api/admin/submissions/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session.token}`,
    },
    body: JSON.stringify({ approval_status }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Failed to update submission status.');
  }
  return data.submission as EntrepreneurSubmission;
}

export async function deleteSubmission(
  session: AdminSession,
  id: string
): Promise<void> {
  if (session.mode === 'supabase') {
    const supabase = getSupabaseClient();
    if (!supabase) throw new Error('Supabase client is unavailable.');

    const { error } = await supabase
      .from('entrepreneur_submissions')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(error.message || 'Failed to delete submission.');
    }
    return;
  }

  const res = await fetch(`/api/admin/submissions/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${session.token}`,
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Failed to delete submission.');
  }
}
