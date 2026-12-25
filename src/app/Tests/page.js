'use client';

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useTestRun } from '@/hooks/useTestRun';

const CHAPTER_OPTIONS = [
  { number: '1', title: 'Chapter 1: The Ever-Evolving World of Science' },
  { number: '2', title: 'Chapter 2: Exploring Substances (Acids, Bases & Neutral)' },
  { number: '3', title: 'Chapter 3: Electricity: Circuits and their Components' },
  { number: '4', title: 'Chapter 4: The World of Metals and Non-metals' },
  { number: '5', title: 'Chapter 5: Changes Around Us (Physical & Chemical)' },
  { number: '6', title: 'Chapter 6: Adolescence: A Stage of Growth and Change' },
  { number: '7', title: 'Chapter 7: Heat Transfer in Nature' },
  { number: '8', title: 'Chapter 8: Measurement of Time and Motion' },
  { number: '9', title: 'Chapter 9: Life Processes in Animals' },
  { number: '10', title: 'Chapter 10: Life Processes in Plants' },
  { number: '11', title: 'Chapter 11: Light: Shadows and Reflections' },
  { number: '12', title: 'Chapter 12: Earth, Moon, and the Sun' },
];

const STATUS_TONE = {
  completed: 'border-accent/50 bg-accent-quiet text-accent-soft',
  rejected: 'border-destructive/50 bg-destructive/10 text-destructive',
  awaiting_approval: 'border-brass/50 bg-brass-quiet text-brass',
  degraded: 'border-brass/50 bg-brass-quiet text-brass',
};

export default function TestsPage() {
  const { user, token, isAuthenticated } = useAuth();
  const isSuperuser = Boolean(user?.isSuperuser || user?.role === 'superadmin');

  const {
    runId,
    status,
    draft,
    verification,
    meta,
    events,
    decision,
    error,
    isSubmittingDecision,
    startTestRun,
    submitDecision,
  } = useTestRun({ token });

  const [selectedChapter, setSelectedChapter] = useState('2');
  const [feedback, setFeedback] = useState('');
  const [showEvents, setShowEvents] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    try {
      await startTestRun({
        collection_name: 'science_grade_7',
        class_level: '7',
        subject: 'Science',
        chapter_number: selectedChapter,
      });
    } catch (err) {
      console.error('Test generation error:', err);
    }
  };

  const handleDecision = async (approved) => {
    try {
      await submitDecision({ approved, feedback });
      setFeedback('');
    } catch (err) {
      console.error('Decision error:', err);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-faint">Tests</p>
        <h1 className="mt-3 font-display text-3xl text-ink">Chapter Test Generator</h1>
        <p className="mt-2 text-ink-muted">Please log in to generate and review chapter tests.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-6 py-10">
      {/* Header */}
      <div className="border-b border-rule pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-faint">Tests</p>
        <h1 className="mt-3 font-display text-3xl font-normal text-ink">
          CBSE Class 7 Science Test Pipeline
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Automated generation with batched quality verification, self-repair, and human approval.
        </p>
      </div>

      {/* Chapter Selection Form */}
      <form onSubmit={handleGenerate} className="space-y-4 rounded-sm border border-rule bg-card p-5">
        <div>
          <label
            htmlFor="chapter-select"
            className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint"
          >
            Select Chapter (Class 7 Science)
          </label>
          <select
            id="chapter-select"
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(e.target.value)}
            disabled={status === 'loading'}
            className="w-full rounded-sm border border-input bg-surface-raised px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none disabled:opacity-60"
          >
            {CHAPTER_OPTIONS.map((c) => (
              <option key={c.number} value={c.number}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover disabled:opacity-50"
        >
          {status === 'loading' ? 'Generating & Verifying Test...' : 'Start Test Pipeline'}
        </button>
      </form>

      {/* Error alert */}
      {error && (
        <div role="alert" className="border-l-2 border-destructive bg-destructive/[0.08] px-4 py-3 text-sm text-ink">
          <strong className="font-medium">Error:</strong> {error}
        </div>
      )}

      {/* Status & Badges Bar */}
      {runId && (
        <div className="space-y-3 rounded-sm border border-rule bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">Run ID</span>
              <code className="ml-2 rounded-sm bg-surface-sunken px-2 py-0.5 font-mono text-sm text-ink">{runId}</code>
            </div>

            {/* Status Badge */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-ink-muted">Status</span>
              <span
                className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                  STATUS_TONE[status] ?? 'border-rule bg-secondary text-ink'
                }`}
              >
                {status.replace('_', ' ')}
              </span>

              {meta?.degraded && (
                <span className="border border-brass/50 bg-brass-quiet px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-brass">
                  Degraded Mode
                </span>
              )}
            </div>
          </div>

          {/* Verification summary counts */}
          {verification && (
            <div className="grid grid-cols-2 gap-2 border-t border-rule pt-3 text-sm sm:grid-cols-4">
              <div className="bg-surface-raised p-2">
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">Checked</span>
                <span className="font-mono text-ink">{verification.checked}</span>
              </div>
              <div className="bg-surface-raised p-2">
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">Corrected</span>
                <span className="font-mono text-accent-soft">{verification.corrected}</span>
              </div>
              <div className="bg-surface-raised p-2">
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">Regenerated</span>
                <span className="font-mono text-brass">{verification.regenerated}</span>
              </div>
              <div className="bg-surface-raised p-2">
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">Dropped</span>
                <span className="font-mono text-destructive">{verification.dropped}</span>
              </div>
            </div>
          )}

          {/* Latency breakdown */}
          {meta?.latency_ms && (
            <div className="flex flex-wrap gap-3 border-t border-rule pt-2 font-mono text-[11px] text-ink-faint">
              <span>Fetch {meta.latency_ms.fetch}ms</span>
              <span>Generate {meta.latency_ms.generate}ms</span>
              <span>Verify {meta.latency_ms.verify}ms</span>
              <span>Repair {meta.latency_ms.repair}ms</span>
              <span>Total {meta.latency_ms.total}ms</span>
            </div>
          )}
        </div>
      )}

      {/* Superuser Approval Controls */}
      {status === 'awaiting_approval' && (
        <div className="space-y-3 border-l-2 border-brass bg-brass-quiet/50 p-5">
          <h2 className="font-display text-xl text-ink">Review & Approval Required</h2>
          <p className="text-sm text-ink-muted">
            {isSuperuser
              ? 'As a superuser, please inspect the generated test draft below and record your decision.'
              : 'This test draft is currently awaiting review by a Superuser.'}
          </p>

          {isSuperuser && (
            <div className="space-y-3 pt-2">
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Optional feedback or notes on this paper..."
                rows={2}
                className="w-full rounded-sm border border-input bg-surface-raised p-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => handleDecision(true)}
                  disabled={isSubmittingDecision}
                  className="rounded-sm bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover disabled:opacity-50"
                >
                  Approve Test
                </button>
                <button
                  type="button"
                  onClick={() => handleDecision(false)}
                  disabled={isSubmittingDecision}
                  className="rounded-sm border border-destructive/60 px-4 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
                >
                  Reject Test
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Decision Summary Banner */}
      {decision && (
        <div
          className={`border-l-2 px-4 py-3 text-sm ${
            decision.approved
              ? 'border-accent bg-accent-quiet/60 text-ink'
              : 'border-destructive bg-destructive/[0.08] text-ink'
          }`}
        >
          <strong className="font-medium">Decision:</strong> {decision.approved ? 'Approved' : 'Rejected'}
          {decision.feedback && <p className="mt-1 text-ink-muted">Feedback: {decision.feedback}</p>}
        </div>
      )}

      {/* Draft Preview */}
      {draft && (
        <div className="space-y-6 rounded-sm border border-rule bg-card p-6">
          <div className="border-b border-rule pb-4">
            <h2 className="font-display text-2xl text-ink">{draft.chapter_title}</h2>
            <div className="mt-2 flex flex-wrap gap-4 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
              <span>Subject: {draft.subject} (Class {draft.class_level})</span>
              <span>Marks: {draft.total_marks}</span>
              <span>Duration: {draft.duration_minutes} min</span>
              <span>Questions: {draft.questions?.length}</span>
            </div>
          </div>

          {/* Question List */}
          <div className="space-y-6">
            {draft.questions?.map((q) => (
              <div key={q.question_number} className="space-y-2 border border-rule bg-surface-raised p-4">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                  <span>Q{q.question_number} · {q.question_type}</span>
                  <span>{q.marks} Mark{q.marks > 1 ? 's' : ''} ({q.difficulty})</span>
                </div>

                <p className="whitespace-pre-wrap text-base font-medium text-ink">{q.question_text}</p>

                {/* Options */}
                {q.options && q.options.length > 0 && (
                  <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                    {q.options.map((opt) => (
                      <div
                        key={opt.label}
                        className={`border p-2 text-sm ${
                          q.correct_answer === opt.label
                            ? 'border-brass/60 bg-brass-quiet font-medium text-ink'
                            : 'border-rule bg-card text-ink-muted'
                        }`}
                      >
                        <span className="mr-2 font-mono font-bold">{opt.label}:</span>
                        {opt.text}
                      </div>
                    ))}
                  </div>
                )}

                {/* Sub-questions for Case Study */}
                {q.sub_questions && q.sub_questions.length > 0 && (
                  <div className="mt-2 space-y-3 border-l-2 border-accent/50 pl-4">
                    {q.sub_questions.map((sq) => (
                      <div key={sq.sub_question_number} className="space-y-1 text-sm">
                        <div className="font-medium text-ink">
                          ({sq.sub_question_number}) {sq.question_text} [{sq.marks}M]
                        </div>
                        {sq.options && (
                          <div className="grid grid-cols-1 gap-1 text-xs sm:grid-cols-2">
                            {sq.options.map((so) => (
                              <div
                                key={so.label}
                                className={`border p-1 ${
                                  sq.correct_answer === so.label
                                    ? 'border-brass/60 bg-brass-quiet font-medium text-ink'
                                    : 'border-rule bg-card text-ink-muted'
                                }`}
                              >
                                {so.label}: {so.text}
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="text-xs text-brass">
                          <strong>Ans:</strong> {sq.correct_answer} — {sq.explanation}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Answer Key & Explanation */}
                {q.correct_answer && (
                  <div className="border-t border-rule pt-2 text-xs text-ink-muted">
                    <span className="font-mono text-brass">Correct Answer: {q.correct_answer}</span>
                    {q.explanation && <p className="mt-0.5">{q.explanation}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Audit Trail Log */}
      {events && events.length > 0 && (
        <div className="rounded-sm border border-rule bg-card p-4 text-sm">
          <button
            type="button"
            onClick={() => setShowEvents(!showEvents)}
            className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted"
          >
            <span>Audit Trail Events ({events.length})</span>
            <span>{showEvents ? 'Hide' : 'Show'}</span>
          </button>

          {showEvents && (
            <div className="mt-3 space-y-2 border-t border-rule pt-2">
              {events.map((ev, i) => (
                <div key={i} className="flex justify-between gap-2 border border-rule bg-surface-raised p-2 text-xs">
                  <div>
                    <span className="font-mono text-accent-soft">[{ev.node}]</span>{' '}
                    <span className="text-ink">{ev.summary}</span>
                  </div>
                  <div className="whitespace-nowrap font-mono text-ink-faint">
                    {ev.latency_ms > 0 && <span>{ev.latency_ms}ms · </span>}
                    {ev.provider}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
