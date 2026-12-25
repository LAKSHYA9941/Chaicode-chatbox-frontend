'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/AuthContext';
import { AppShell } from '../../components/layout/AppShell';
import { Container } from '../../components/layout/Container';
import { Button } from '../../components/ui/Button';
import { GuardMessage } from './components/GuardMessage';
import { LoadingState } from './components/LoadingState';
import { CoursesTab } from './components/CoursesTab';
import { IngestionPanel } from './components/IngestionPanel';
import {
  Activity,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  CalendarRange,
  Layers,
  MessageSquareText,
  TrendingUp,
  Users,
} from 'lucide-react';

export default function AdminPage() {
  const router = useRouter();
  const { user, token, isAuthenticated, loading: authLoading } = useAuth();

  const buildApiUrl = useCallback((path) => {
    const rawApiBase = process.env.NEXT_PUBLIC_API_BASE_URL || '/api';
    const trimmedApiBase = rawApiBase.replace(/\/$/, '');
    const apiBaseUrl = /\/api($|\/)/.test(trimmedApiBase)
      ? trimmedApiBase
      : `${trimmedApiBase}/api`;
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${apiBaseUrl}${normalizedPath}`;
  }, []);

  const isSuperuser = useMemo(() => {
    if (!user) return false;
    return !!user.isSuperuser || user.role === 'superadmin';
  }, [user]);

  const [tab, setTab] = useState('insights');
  const [courses, setCourses] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [files, setFiles] = useState([]);
  const [forceRecreate, setForceRecreate] = useState(false);
  const [ingestInfo, setIngestInfo] = useState(null);
  const [insights, setInsights] = useState(null);
  const [ingestLogs, setIngestLogs] = useState([]);

  const jsonHeaders = useMemo(
    () => ({
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    }),
    [token]
  );

  useEffect(() => {
    if (isAuthenticated && !isSuperuser) {
      router.push('/Dashboard');
    }
  }, [isAuthenticated, isSuperuser, router]);

  const loadCourses = useCallback(async () => {
    try {
      const res = await fetch(buildApiUrl('/courses'));
      const data = await res.json();
      if (res.ok) {
        setCourses(data.courses || []);
      }
    } catch (err) {
      console.warn('Failed to load courses', err);
    }
  }, [buildApiUrl]);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const loadInsights = useCallback(async () => {
    try {
      const res = await fetch(buildApiUrl('/admin/insights'), { headers: jsonHeaders });
      const data = await res.json();
      if (res.ok) {
        setInsights(data);
      } else {
        setError(data?.message || 'Failed to load insights');
      }
    } catch (err) {
      setError(err.message);
    }
  }, [jsonHeaders, buildApiUrl]);

  useEffect(() => {
    loadInsights();
  }, [loadInsights]);

  const handleCreateCourse = useCallback(
    async (payload, reset) => {
      setSubmitting(true);
      setError('');
      try {
        const res = await fetch(buildApiUrl('/admin/courses'), {
          method: 'POST',
          headers: jsonHeaders,
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.message || 'Create failed');
        }
        reset?.();
        await loadCourses();
      } catch (err) {
        setError(err.message);
      } finally {
        setSubmitting(false);
      }
    },
    [jsonHeaders, loadCourses, buildApiUrl]
  );

  const handleDeleteCourse = useCallback(
    async (courseId) => {
      if (!courseId) return;
      if (!confirm(`Delete course ${courseId}? This does not drop vectors unless specified by backend.`)) {
        return;
      }
      setSubmitting(true);
      setError('');
      try {
        const res = await fetch(buildApiUrl(`/admin/courses/${courseId}`), {
          method: 'DELETE',
          headers: jsonHeaders,
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data?.message || 'Delete failed');
        }
        await loadCourses();
      } catch (err) {
        setError(err.message);
      } finally {
        setSubmitting(false);
      }
    },
    [jsonHeaders, loadCourses, buildApiUrl]
  );

  const handleCourseSelection = useCallback((courseId) => {
    setSelectedCourseId(courseId);
    setIngestInfo(null);
    setIngestLogs([]);
  }, []);

  const handleFilesSelected = useCallback((selectedFiles) => {
    setFiles(selectedFiles);
    setIngestInfo(null);
    setIngestLogs([]);
  }, []);

  const handleRemoveFile = useCallback((index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setIngestInfo(null);
  }, []);

  const handleIngest = useCallback(async () => {
    if (!selectedCourseId) {
      setError('Select a course before ingestion.');
      return;
    }
    if (files.length === 0) {
      setError('Select at least one .vtt file.');
      return;
    }

    setSubmitting(true);
    setError('');
    setIngestLogs([]);
    try {
      const formData = new FormData();
      files.forEach((file) => formData.append('files', file));
      formData.append('forceRecreate', forceRecreate ? 'true' : 'false');

      const authHeaders = token ? { Authorization: `Bearer ${token}` } : undefined;

      const res = await fetch(buildApiUrl(`/admin/ingest/${selectedCourseId}`), {
        method: 'POST',
        headers: authHeaders,
        body: formData,
      });

      let data;
      try {
        data = await res.json();
      } catch {
        data = null;
      }

      if (!res.ok) {
        if (Array.isArray(data?.progress)) setIngestLogs(data.progress);
        throw new Error(data?.message || 'Ingestion failed');
      }

      const progress = Array.isArray(data?.progress) ? data.progress : [];
      setIngestLogs(progress);
      setIngestInfo({
        message: data?.message || 'Ingestion completed',
        upserted: data?.result?.upserted || 0,
        processedFiles: data?.result?.processedFiles ?? files.length,
        totalFiles: data?.result?.totalFiles ?? files.length,
        forceRecreate: data?.forceRecreate === true,
        progress,
      });

      setFiles([]);
      setForceRecreate(false);
      await loadCourses();
      if (tab === 'insights') {
        await loadInsights();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }, [files, forceRecreate, loadCourses, loadInsights, selectedCourseId, tab, token]);

  const handleNavigateDashboard = () => {
    router.push('/Dashboard');
  };

  if (authLoading) {
    return <LoadingState />;
  }

  if (!isAuthenticated) {
    return (
      <GuardMessage
        title="Authentication Required"
        description="Please log in to access the admin panel."
        actionLabel="Go to Login"
        onAction={() => router.push('/Login')}
      />
    );
  }

  if (!isSuperuser) {
    return (
      <GuardMessage
        title="Insufficient Permissions"
        description="Your account does not have superuser access. Contact an administrator."
        actionLabel="Return to Dashboard"
        onAction={() => router.push('/Dashboard')}
      />
    );
  }

  const messagesByCourseData = (insights?.messagesByCourse ?? [])
    .slice()
    .sort((a, b) => ((b?.messages ?? 0) - (a?.messages ?? 0)));
  const maxMessages = messagesByCourseData.reduce((max, entry) => Math.max(max, entry?.messages ?? 0), 0) || 1;
  const totalUsers = insights?.stats?.totalUsers ?? 0;
  const totalMessages = insights?.stats?.totalMessages ?? 0;
  const courseCount = insights?.courses?.length ?? 0;
  const userActivity = insights?.userActivity ?? {};
  const todaySignups = userActivity.today ?? 0;
  const weekSignups = userActivity.week ?? 0;
  const monthSignups = userActivity.month ?? 0;
  const activeNowUsers = userActivity.activeNow ?? 0;
  const avgMessagesPerCourse = messagesByCourseData.length
    ? Math.round(
      messagesByCourseData.reduce((sum, entry) => sum + (entry?.messages ?? 0), 0) /
      messagesByCourseData.length
    )
    : 0;
  const recentIngestions = (insights?.recentIngestions ?? []).slice(0, 6);
  const signupTrend = (insights?.signupTrend ?? []).slice();
  const maxSignupTrend = signupTrend.reduce((max, entry) => Math.max(max, entry?.signups ?? 0), 0) || 1;
  const ingestionStats = recentIngestions.reduce(
    (acc, entry) => {
      const status = (entry?.status ?? '').toLowerCase();
      if (['completed', 'success', 'succeeded'].includes(status)) {
        acc.completed += 1;
      } else if (['failed', 'error'].includes(status)) {
        acc.failed += 1;
      } else if (['running', 'processing', 'in-progress', 'pending', 'queued'].includes(status)) {
        acc.inflight += 1;
      } else {
        acc.other += 1;
      }
      return acc;
    },
    { completed: 0, failed: 0, inflight: 0, other: 0 }
  );
  const totalTrackedIngestions = Object.values(ingestionStats).reduce((sum, value) => sum + value, 0);
  const completionRate = totalTrackedIngestions
    ? Math.round((ingestionStats.completed / totalTrackedIngestions) * 100)
    : null;
  const topCourseLabel = messagesByCourseData[0]?._id ?? '—';

  return (
    <AppShell>
      <Container size="lg" className="py-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-faint">Operations</p>
            <h1 className="mt-2 font-display text-3xl font-normal text-ink">Admin Panel</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" className="text-xs" onClick={handleNavigateDashboard}>
              Go to Dashboard
            </Button>
            <Button variant={tab === 'insights' ? 'secondary' : 'outline'} onClick={() => setTab('insights')} disabled={submitting}>Insights</Button>
            <Button variant={tab === 'courses' ? 'secondary' : 'outline'} onClick={() => setTab('courses')} disabled={submitting}>Courses</Button>
            <Button variant={tab === 'ingest' ? 'secondary' : 'outline'} onClick={() => setTab('ingest')} disabled={submitting}>Ingestion</Button>
          </div>
        </div>

        {error && (
          <div role="alert" className="border-l-2 border-destructive bg-destructive/[0.08] px-4 py-3 text-sm text-ink">{error}</div>
        )}

        {tab === 'courses' && (
          <CoursesTab
            courses={courses}
            submitting={submitting}
            onCreate={handleCreateCourse}
            onDelete={handleDeleteCourse}
          />
        )}

        {tab === 'ingest' && (
          <IngestionPanel
            courses={courses}
            selectedCourseId={selectedCourseId}
            onSelectCourse={handleCourseSelection}
            files={files}
            onFilesSelected={handleFilesSelected}
            onRemoveFile={handleRemoveFile}
            forceRecreate={forceRecreate}
            onToggleForceRecreate={setForceRecreate}
            ingestInfo={ingestInfo}
            onSubmit={handleIngest}
            submitting={submitting}
            logs={ingestLogs}
          />
        )}

        {tab === 'insights' && (
          <div className="space-y-6">
            {!insights && <div className="text-sm text-muted-foreground">Loading...</div>}
            {insights && (
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <MetricCard
                    icon={Users}
                    label="Total Users"
                    value={totalUsers.toLocaleString()}
                    helper={`${courseCount.toLocaleString()} courses onboarded`}
                  />
                  <MetricCard
                    icon={MessageSquareText}
                    label="Conversations"
                    value={totalMessages.toLocaleString()}
                    helper={`${avgMessagesPerCourse.toLocaleString()} avg / course`}
                  />
                  <MetricCard
                    icon={Layers}
                    label="Active Courses"
                    value={courseCount.toLocaleString()}
                    helper={`Top course: ${topCourseLabel}`}
                  />
                  <MetricCard
                    icon={CalendarClock}
                    label="Active Now"
                    value={activeNowUsers.toLocaleString()}
                    helper="Last 15 min"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                  <MetricCard
                    icon={CalendarCheck}
                    label="Signups Today"
                    value={todaySignups.toLocaleString()}
                    helper="Since midnight"
                  />
                  <MetricCard
                    icon={CalendarRange}
                    label="Signups (7 days)"
                    value={weekSignups.toLocaleString()}
                    helper="Rolling week"
                  />
                  <MetricCard
                    icon={CalendarDays}
                    label="Signups (month)"
                    value={monthSignups.toLocaleString()}
                    helper="Current month"
                  />
                  <MetricCard
                    icon={TrendingUp}
                    label="Ingestion Success"
                    value={completionRate !== null ? `${completionRate}%` : '—'}
                    helper={`${ingestionStats.completed}/${totalTrackedIngestions || 0} completed recently`}
                  />
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  <GlassPanel
                    title="Messages by Course"
                    description="Volume of user conversations across courses"
                    className="lg:col-span-2"
                  >
                    <CourseBarList data={messagesByCourseData} max={maxMessages} />
                  </GlassPanel>

                  <GlassPanel
                    title="Ingestion Pulse"
                    description="Snapshot of recent ingestion runs"
                  >
                    <IngestionSummary stats={ingestionStats} completionRate={completionRate} />
                  </GlassPanel>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  <GlassPanel
                    title="Signup Momentum"
                    description="New users joining over the last 7 days"
                    className="lg:col-span-2"
                  >
                    <SignupTrendChart data={signupTrend} max={maxSignupTrend} />
                  </GlassPanel>

                  <GlassPanel
                    title="Recent Ingestions"
                    description="Latest processing events across the platform"
                  >
                    <RecentIngestionList ingestions={recentIngestions} />
                  </GlassPanel>
                </div>
              </div>
            )}
          </div>
        )}

      </Container>
    </AppShell>
  );
}

function MetricCard({ icon: Icon, label, value, helper }) {
  return (
    <div className="rounded-sm border border-rule bg-card p-4">
      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
        <Icon className="h-3.5 w-3.5 text-accent-soft" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <div className="mt-3 font-display text-3xl font-normal leading-none text-ink">{value}</div>
      {helper && <div className="mt-2 text-xs text-ink-faint">{helper}</div>}
    </div>
  );
}

function GlassPanel({ title, description, children, className = '' }) {
  return (
    <div className={`rounded-sm border border-rule bg-card p-5 ${className}`}>
      <div className="space-y-4">
        <div>
          <h3 className="font-display text-lg font-normal text-ink">{title}</h3>
          {description && <p className="text-xs text-ink-faint">{description}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}

function CourseBarList({ data, max }) {
  if (!data.length) {
    return <EmptyState message="No course conversations yet" />;
  }

  return (
    <div className="space-y-4">
      {data.map((item, index) => {
        const label = item?._id ?? `Course ${index + 1}`;
        const value = item?.messages ?? 0;
        const width = Math.max((value / max) * 100, value > 0 ? 8 : 0);

        return (
          <div key={label} className="space-y-1">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span className="truncate pr-3 font-medium text-ink">{label}</span>
              <span className="font-mono text-ink">{value.toLocaleString()}</span>
            </div>
            <div className="h-1.5 overflow-hidden bg-secondary">
              <div className="h-full bg-accent" style={{ width: `${width}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function IngestionSummary({ stats, completionRate }) {
  const rows = [
    { label: 'Completed', value: stats.completed, tone: 'bg-accent' },
    { label: 'In Progress', value: stats.inflight, tone: 'bg-accent-soft' },
    { label: 'Failed', value: stats.failed, tone: 'bg-destructive' },
    { label: 'Other', value: stats.other, tone: 'bg-ink-faint' },
  ];

  if (!rows.some(row => row.value > 0)) {
    return <EmptyState message="No recent ingestion activity" />;
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {rows.map(row => (
          <div key={row.label} className="space-y-1">
            <div className="flex items-center justify-between text-xs text-ink-muted">
              <span>{row.label}</span>
              <span className="font-mono text-ink">{row.value}</span>
            </div>
            <div className="h-1.5 overflow-hidden bg-secondary">
              <div className={`h-full ${row.tone}`} style={{ width: `${Math.min(row.value * 20, 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
      {completionRate !== null && (
        <div className="flex items-center gap-2 border border-rule bg-surface-raised p-3 text-xs text-ink-muted">
          <Activity className="h-4 w-4 text-accent-soft" />
          <div>
            <div className="font-medium text-ink">{completionRate}% completion rate</div>
            <div className="text-ink-faint">Across the most recent ingestion runs</div>
          </div>
        </div>
      )}
    </div>
  );
}

function RecentIngestionList({ ingestions }) {
  if (!ingestions.length) {
    return <EmptyState message="No recent ingestions" />;
  }

  return (
    <div className="space-y-3">
      {ingestions.map(ing => {
        const courseLabel = ing?.courseId ?? 'Unknown course';
        const identifier = ing?._id ?? courseLabel;
        const timestamp = ing?.updatedAt || ing?.createdAt || null;
        const formattedTimestamp = timestamp ? formatTimestamp(timestamp) : null;

        return (
          <div
            key={identifier}
            className="flex items-center justify-between gap-3 border border-rule bg-surface-raised px-4 py-3"
          >
            <div className="space-y-1">
              <div className="text-sm font-medium text-ink">{courseLabel}</div>
              {formattedTimestamp && <div className="font-mono text-[11px] text-ink-faint">{formattedTimestamp}</div>}
            </div>
            <StatusBadge status={ing?.status} />
          </div>
        );
      })}
    </div>
  );
}

function StatusBadge({ status }) {
  const normalized = (status ?? 'unknown').toLowerCase();
  const toneMap = {
    completed: 'border-accent/50 bg-accent-quiet text-accent-soft',
    success: 'border-accent/50 bg-accent-quiet text-accent-soft',
    succeeded: 'border-accent/50 bg-accent-quiet text-accent-soft',
    running: 'border-rule bg-secondary text-ink',
    processing: 'border-rule bg-secondary text-ink',
    'in-progress': 'border-rule bg-secondary text-ink',
    pending: 'border-brass/50 bg-brass-quiet text-brass',
    queued: 'border-brass/50 bg-brass-quiet text-brass',
    failed: 'border-destructive/50 bg-destructive/10 text-destructive',
    error: 'border-destructive/50 bg-destructive/10 text-destructive',
  };

  const badgeTone = toneMap[normalized] ?? 'border-rule bg-surface-raised text-ink-muted';

  return (
    <span className={`inline-flex items-center border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${badgeTone}`}>
      {normalized.replace('-', ' ')}
    </span>
  );
}

function EmptyState({ message }) {
  return (
    <div className="border border-dashed border-rule p-4 text-center text-xs text-ink-faint">
      {message}
    </div>
  );
}

function formatTimestamp(value) {
  try {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return null;
    return date.toLocaleString();
  } catch (err) {
    console.warn('Failed to format timestamp', err);
    return null;
  }
}

function SignupTrendChart({ data, max }) {
  if (!data.length) {
    return <EmptyState message="No recent signup activity" />;
  }

  return (
    <div className="flex h-36 items-end justify-between gap-4">
      {data.map((point) => {
        const value = point?.signups ?? 0;
        const height = Math.max((value / max) * 100, value > 0 ? 12 : 0);
        const dayLabel = formatDayLabel(point?.date);

        return (
          <div key={point?.date ?? Math.random()} className="flex w-full max-w-[56px] flex-col items-center gap-1">
            <div className="flex h-full w-full items-end justify-center">
              <div
                className="w-full bg-accent"
                style={{ height: `${height}%` }}
              />
            </div>
            <div className="font-mono text-[11px] text-ink-muted">{dayLabel}</div>
            <div className="font-mono text-[10px] text-ink-faint">{value}</div>
          </div>
        );
      })}
    </div>
  );
}

function formatDayLabel(value) {
  if (!value) return '—';
  try {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString(undefined, { weekday: 'short' });
  } catch {
    return value;
  }
}