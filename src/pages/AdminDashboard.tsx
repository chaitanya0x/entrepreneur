import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  deleteSubmission,
  fetchAllSubmissions,
  updateSubmissionStatus,
  type AdminSession,
} from '../lib/api.ts';
import {
  INDUSTRY_CATEGORIES,
  type ApprovalStatus,
  type EntrepreneurSubmission,
} from '../types/submission.ts';

interface AdminDashboardProps {
  session: AdminSession;
  onLogout: () => void;
  onNavigateHome: () => void;
}

const STATUS_META: Record<
  ApprovalStatus,
  { label: string; textClass: string; Icon: typeof Clock }
> = {
  pending: {
    label: 'Pending',
    textClass: 'text-amber-700 dark:text-amber-400',
    Icon: Clock,
  },
  approved: {
    label: 'Approved',
    textClass: 'text-emerald-700 dark:text-emerald-400',
    Icon: CheckCircle2,
  },
  rejected: {
    label: 'Rejected',
    textClass: 'text-red-700 dark:text-red-400',
    Icon: XCircle,
  },
};

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function AdminDashboard({
  session,
  onLogout,
  onNavigateHome,
}: AdminDashboardProps) {
  const [submissions, setSubmissions] = useState<EntrepreneurSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ApprovalStatus>('all');
  const [industryFilter, setIndustryFilter] = useState<string>('All');
  const [dateFilter, setDateFilter] = useState<string>('');

  const [selectedSubmission, setSelectedSubmission] =
    useState<EntrepreneurSubmission | null>(null);
  const [mutatingId, setMutatingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadSubmissions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllSubmissions(session);
      setSubmissions(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load submissions.');
    } finally {
      setLoading(false);
    }
  }, [session]);

  useEffect(() => {
    loadSubmissions();
  }, [loadSubmissions]);

  const counts = useMemo(() => {
    let pending = 0;
    let approved = 0;
    let rejected = 0;
    for (const s of submissions) {
      if (s.approval_status === 'pending') pending += 1;
      else if (s.approval_status === 'approved') approved += 1;
      else if (s.approval_status === 'rejected') rejected += 1;
    }
    return {
      total: submissions.length,
      pending,
      approved,
      rejected,
    };
  }, [submissions]);

  const filteredSubmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return submissions.filter((item) => {
      if (statusFilter !== 'all' && item.approval_status !== statusFilter) {
        return false;
      }
      if (industryFilter !== 'All' && item.industry !== industryFilter) {
        return false;
      }
      if (dateFilter) {
        const itemDate = new Date(item.created_at).toISOString().slice(0, 10);
        if (itemDate !== dateFilter) return false;
      }
      if (q) {
        const matchesName = item.full_name.toLowerCase().includes(q);
        const matchesBusiness = (item.business_name || '').toLowerCase().includes(q);
        const matchesEmail = item.email.toLowerCase().includes(q);
        if (!matchesName && !matchesBusiness && !matchesEmail) {
          return false;
        }
      }
      return true;
    });
  }, [submissions, statusFilter, industryFilter, dateFilter, searchQuery]);

  const handleStatusChange = async (id: string, nextStatus: ApprovalStatus) => {
    setMutatingId(id);
    setError(null);
    try {
      const updated = await updateSubmissionStatus(session, id, nextStatus);
      setSubmissions((prev) => prev.map((item) => (item.id === id ? updated : item)));
      setSelectedSubmission((prev) => (prev && prev.id === id ? updated : prev));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status.');
    } finally {
      setMutatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setMutatingId(id);
    setError(null);
    try {
      await deleteSubmission(session, id);
      setSubmissions((prev) => prev.filter((item) => item.id !== id));
      if (selectedSubmission?.id === id) {
        setSelectedSubmission(null);
      }
      setConfirmDeleteId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete submission.');
    } finally {
      setMutatingId(null);
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-neutral-50 py-10 transition-colors duration-200 dark:bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Dashboard Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-neutral-800 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Eluru Entrepreneur Club / Admin Portal
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
              Idea Submissions Review
            </h1>
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              Signed in as {session.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={loadSubmissions}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-neutral-300 bg-white px-3.5 text-xs font-semibold text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800 whitespace-nowrap shrink-0"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-neutral-300 bg-white px-3.5 text-xs font-semibold text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Public Site</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-neutral-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 whitespace-nowrap shrink-0"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-[#111216]">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Total Submissions
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-neutral-950 dark:text-white">
              {counts.total}
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-[#111216]">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Pending Review
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-amber-600 dark:text-amber-400">
              {counts.pending}
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-[#111216]">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Approved Publicly
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
              {counts.approved}
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-[#111216]">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Rejected
            </p>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-red-600 dark:text-red-400">
              {counts.rejected}
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-[#111216] md:grid-cols-12">
          <div className="relative md:col-span-4">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search entrepreneur or business..."
              aria-label="Search by entrepreneur name"
              className="h-10 w-full rounded-lg border border-neutral-300 bg-white pl-9 pr-3 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-blue-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
              aria-label="Filter by industry"
              className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm text-neutral-950 focus:border-blue-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
            >
              <option value="All">All Industries</option>
              {INDUSTRY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              aria-label="Filter by submission date"
              className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-sm tabular-nums text-neutral-950 focus:border-blue-600 focus:outline-none dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-neutral-100 p-1 dark:bg-neutral-900 md:col-span-3">
            {(['all', 'pending', 'approved', 'rejected'] as const).map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`flex-1 rounded-md py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                      : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-2.5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Submissions Data Table */}
        <div className="mt-6 overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#111216]">
          {loading ? (
            <div className="space-y-3 p-6">
              {[0, 1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="h-11 animate-pulse rounded-lg bg-neutral-100 dark:bg-neutral-900"
                />
              ))}
            </div>
          ) : filteredSubmissions.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="font-display text-base font-semibold text-neutral-900 dark:text-white">
                {submissions.length === 0
                  ? 'No submissions received yet'
                  : 'No submissions match your current filters'}
              </p>
              <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                {submissions.length === 0
                  ? 'Entrepreneur ideas submitted from the website will appear here for review.'
                  : 'Try clearing the search term, industry, or date filter.'}
              </p>
              {(searchQuery || statusFilter !== 'all' || industryFilter !== 'All' || dateFilter) && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                    setIndustryFilter('All');
                    setDateFilter('');
                  }}
                  className="mt-4 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  Clear all filters
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-neutral-200 bg-neutral-50 text-xs font-semibold text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-400">
                    <th className="px-4 py-3">Entrepreneur</th>
                    <th className="px-4 py-3">Business / Venture</th>
                    <th className="px-4 py-3">Industry</th>
                    <th className="px-4 py-3">Stage</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Submitted</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                  {filteredSubmissions.map((item) => {
                    const meta = STATUS_META[item.approval_status];
                    const StatusIcon = meta.Icon;
                    const busy = mutatingId === item.id;

                    return (
                      <tr
                        key={item.id}
                        className="transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900/40"
                      >
                        <td className="px-4 py-3.5">
                          <div className="font-medium text-neutral-950 dark:text-white">
                            {item.full_name}
                          </div>
                          <div className="text-xs text-neutral-500 dark:text-neutral-400">
                            {item.location}
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-neutral-700 dark:text-neutral-300">
                          {item.business_name || '—'}
                        </td>
                        <td className="px-4 py-3.5 text-neutral-700 dark:text-neutral-300">
                          {item.industry}
                        </td>
                        <td className="px-4 py-3.5 text-neutral-600 dark:text-neutral-400">
                          {item.idea_stage}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${meta.textClass}`}
                          >
                            <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{meta.label}</span>
                          </span>
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
                          {formatDate(item.created_at)}
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setConfirmDeleteId(null);
                                setSelectedSubmission(item);
                              }}
                              title="View full submission"
                              className="inline-flex h-8 items-center gap-1 rounded-md border border-neutral-200 px-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>View</span>
                            </button>

                            {item.approval_status !== 'approved' && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleStatusChange(item.id, 'approved')}
                                className="inline-flex h-8 items-center rounded-md bg-emerald-600 px-2.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                              >
                                Approve
                              </button>
                            )}

                            {item.approval_status !== 'rejected' && (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleStatusChange(item.id, 'rejected')}
                                className="inline-flex h-8 items-center rounded-md border border-neutral-300 px-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 disabled:opacity-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                              >
                                Reject
                              </button>
                            )}

                            {confirmDeleteId === item.id ? (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleDelete(item.id)}
                                className="inline-flex h-8 items-center rounded-md bg-red-600 px-2.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                              >
                                Confirm
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => setConfirmDeleteId(item.id)}
                                aria-label={`Delete submission from ${item.full_name}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-neutral-500 hover:bg-red-50 hover:text-red-600 dark:text-neutral-400 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Individual Submission Detail Modal */}
      <AnimatePresence>
        {selectedSubmission && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedSubmission(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#111216] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5 dark:border-neutral-800">
                <div>
                  <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                    {selectedSubmission.business_name || `${selectedSubmission.full_name}'s Idea`}
                  </h2>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    Submitted on {formatDate(selectedSubmission.created_at)} ·{' '}
                    {selectedSubmission.industry} · {selectedSubmission.idea_stage}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSubmission(null)}
                  aria-label="Close submission detail"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-6 text-sm">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Full Name
                    </p>
                    <p className="mt-0.5 font-medium text-neutral-950 dark:text-white">
                      {selectedSubmission.full_name}
                      {selectedSubmission.age ? ` (${selectedSubmission.age} yrs)` : ''}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Status
                    </p>
                    <p className="mt-0.5 font-medium text-neutral-950 dark:text-white">
                      {selectedSubmission.entrepreneur_status}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Email Address
                    </p>
                    <p className="mt-0.5 font-medium text-neutral-950 dark:text-white">
                      {selectedSubmission.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Phone Number
                    </p>
                    <p className="mt-0.5 font-mono font-medium tabular-nums text-neutral-950 dark:text-white">
                      {selectedSubmission.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Location
                    </p>
                    <p className="mt-0.5 font-medium text-neutral-950 dark:text-white">
                      {selectedSubmission.location}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Instagram
                    </p>
                    <p className="mt-0.5 font-medium text-neutral-950 dark:text-white">
                      {selectedSubmission.instagram_username || 'Not provided'}
                    </p>
                  </div>
                </div>

                <div className="border-t border-neutral-200 pt-5 dark:border-neutral-800">
                  <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    Business Idea
                  </p>
                  <p className="mt-1.5 whitespace-pre-wrap leading-relaxed text-neutral-800 dark:text-neutral-200">
                    {selectedSubmission.business_idea}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    Problem Solved
                  </p>
                  <p className="mt-1.5 whitespace-pre-wrap leading-relaxed text-neutral-800 dark:text-neutral-200">
                    {selectedSubmission.problem_solved}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    Looking For
                  </p>
                  <p className="mt-1 font-medium text-neutral-900 dark:text-neutral-100">
                    {selectedSubmission.looking_for.join(', ')}
                  </p>
                </div>

                {selectedSubmission.additional_information && (
                  <div>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Additional Information
                    </p>
                    <p className="mt-1.5 whitespace-pre-wrap leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {selectedSubmission.additional_information}
                    </p>
                  </div>
                )}

                {/* Status Control Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="modal-status-select"
                      className="text-xs font-medium text-neutral-600 dark:text-neutral-400"
                    >
                      Approval Status:
                    </label>
                    <select
                      id="modal-status-select"
                      value={selectedSubmission.approval_status}
                      disabled={mutatingId === selectedSubmission.id}
                      onChange={(e) =>
                        handleStatusChange(
                          selectedSubmission.id,
                          e.target.value as ApprovalStatus
                        )
                      }
                      className="h-9 rounded-lg border border-neutral-300 bg-white px-2.5 text-xs font-semibold text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={mutatingId === selectedSubmission.id}
                      onClick={() =>
                        handleStatusChange(selectedSubmission.id, 'approved')
                      }
                      className="inline-flex h-9 items-center rounded-lg bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                    >
                      Approve Idea
                    </button>
                    <button
                      type="button"
                      disabled={mutatingId === selectedSubmission.id}
                      onClick={() =>
                        handleStatusChange(selectedSubmission.id, 'rejected')
                      }
                      className="inline-flex h-9 items-center rounded-lg border border-neutral-300 px-3.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-100 disabled:opacity-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      disabled={mutatingId === selectedSubmission.id}
                      onClick={() => handleDelete(selectedSubmission.id)}
                      className="inline-flex h-9 items-center rounded-lg bg-red-600 px-3.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
