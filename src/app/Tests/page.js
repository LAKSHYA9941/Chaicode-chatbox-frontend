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
      <div className="max-w-4xl mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Chapter Test Generator</h1>
        <p className="text-gray-600">Please log in to generate and review chapter tests.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="border-b pb-4">
        <h1 className="text-3xl font-extrabold text-gray-900">CBSE Class 7 Science Test Pipeline</h1>
        <p className="text-gray-600 mt-1">
          Automated generation with batched quality verification, self-repair, and human approval.
        </p>
      </div>

      {/* Chapter Selection Form */}
      <form onSubmit={handleGenerate} className="bg-white p-5 rounded-lg border shadow-sm space-y-4">
        <div>
          <label htmlFor="chapter-select" className="block text-sm font-semibold text-gray-700 mb-1">
            Select Chapter (Class 7 Science):
          </label>
          <select
            id="chapter-select"
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(e.target.value)}
            disabled={status === 'loading'}
            className="w-full p-2.5 border rounded-md bg-gray-50 text-gray-800 focus:ring-2 focus:ring-blue-500"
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
          className="px-5 py-2.5 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {status === 'loading' ? 'Generating & Verifying Test...' : 'Start Test Pipeline'}
        </button>
      </form>

      {/* Error alert */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-md">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Status & Badges Bar */}
      {runId && (
        <div className="bg-gray-50 p-4 rounded-lg border space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Run ID:</span>
              <code className="ml-2 font-mono text-sm bg-gray-200 px-2 py-0.5 rounded">{runId}</code>
            </div>

            {/* Status Badge */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Status:</span>
              <span
                className={`px-3 py-1 text-xs font-bold rounded-full uppercase ${
                  status === 'completed'
                    ? 'bg-green-100 text-green-800 border border-green-300'
                    : status === 'rejected'
                    ? 'bg-red-100 text-red-800 border border-red-300'
                    : status === 'awaiting_approval'
                    ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                    : status === 'degraded'
                    ? 'bg-amber-100 text-amber-800 border border-amber-300'
                    : 'bg-blue-100 text-blue-800 border border-blue-300'
                }`}
              >
                {status.replace('_', ' ')}
              </span>

              {meta?.degraded && (
                <span className="px-2.5 py-1 text-xs font-semibold bg-orange-100 text-orange-800 border border-orange-300 rounded-full">
                  ⚠️ Degraded Mode
                </span>
              )}
            </div>
          </div>

          {/* Verification summary counts */}
          {verification && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t text-sm">
              <div className="bg-white p-2 rounded border">
                <span className="text-gray-500 text-xs block">Checked</span>
                <span className="font-bold text-gray-800">{verification.checked}</span>
              </div>
              <div className="bg-white p-2 rounded border">
                <span className="text-gray-500 text-xs block">Corrected</span>
                <span className="font-bold text-green-600">{verification.corrected}</span>
              </div>
              <div className="bg-white p-2 rounded border">
                <span className="text-gray-500 text-xs block">Regenerated</span>
                <span className="font-bold text-blue-600">{verification.regenerated}</span>
              </div>
              <div className="bg-white p-2 rounded border">
                <span className="text-gray-500 text-xs block">Dropped</span>
                <span className="font-bold text-red-600">{verification.dropped}</span>
              </div>
            </div>
          )}

          {/* Latency breakdown */}
          {meta?.latency_ms && (
            <div className="text-xs text-gray-500 flex flex-wrap gap-3 pt-1">
              <span><strong>Fetch:</strong> {meta.latency_ms.fetch}ms</span>
              <span><strong>Generate:</strong> {meta.latency_ms.generate}ms</span>
              <span><strong>Verify:</strong> {meta.latency_ms.verify}ms</span>
              <span><strong>Repair:</strong> {meta.latency_ms.repair}ms</span>
              <span><strong>Total:</strong> {meta.latency_ms.total}ms</span>
            </div>
          )}
        </div>
      )}

      {/* Superuser Approval Controls */}
      {status === 'awaiting_approval' && (
        <div className="bg-amber-50 border border-amber-200 p-5 rounded-lg space-y-3">
          <h2 className="text-lg font-bold text-amber-900">Review & Approval Required</h2>
          <p className="text-sm text-amber-700">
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
                className="w-full p-2 border rounded-md text-sm text-gray-800"
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => handleDecision(true)}
                  disabled={isSubmittingDecision}
                  className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-md text-sm"
                >
                  ✓ Approve Test
                </button>
                <button
                  type="button"
                  onClick={() => handleDecision(false)}
                  disabled={isSubmittingDecision}
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md text-sm"
                >
                  ✗ Reject Test
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Decision Summary Banner */}
      {decision && (
        <div
          className={`p-4 rounded-md border ${
            decision.approved ? 'bg-green-50 border-green-200 text-green-900' : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          <strong>Decision:</strong> {decision.approved ? 'Approved' : 'Rejected'}
          {decision.feedback && <p className="text-sm mt-1">Feedback: {decision.feedback}</p>}
        </div>
      )}

      {/* Draft Preview */}
      {draft && (
        <div className="bg-white p-6 rounded-lg border shadow-sm space-y-6">
          <div className="border-b pb-4">
            <h2 className="text-2xl font-bold text-gray-900">{draft.chapter_title}</h2>
            <div className="flex gap-4 text-sm text-gray-600 mt-1">
              <span><strong>Subject:</strong> {draft.subject} (Class {draft.class_level})</span>
              <span><strong>Marks:</strong> {draft.total_marks}</span>
              <span><strong>Duration:</strong> {draft.duration_minutes} minutes</span>
              <span><strong>Total Questions:</strong> {draft.questions?.length}</span>
            </div>
          </div>

          {/* Question List */}
          <div className="space-y-6">
            {draft.questions?.map((q) => (
              <div key={q.question_number} className="p-4 border rounded-md bg-gray-50 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-gray-500 uppercase">
                  <span>Q{q.question_number} • {q.question_type}</span>
                  <span>{q.marks} Mark{q.marks > 1 ? 's' : ''} ({q.difficulty})</span>
                </div>

                <p className="text-gray-900 font-medium text-base whitespace-pre-wrap">{q.question_text}</p>

                {/* Options */}
                {q.options && q.options.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {q.options.map((opt) => (
                      <div
                        key={opt.label}
                        className={`p-2 border rounded text-sm ${
                          q.correct_answer === opt.label ? 'bg-green-50 border-green-300 font-semibold' : 'bg-white'
                        }`}
                      >
                        <span className="font-bold mr-2">{opt.label}:</span>
                        {opt.text}
                      </div>
                    ))}
                  </div>
                )}

                {/* Sub-questions for Case Study */}
                {q.sub_questions && q.sub_questions.length > 0 && (
                  <div className="pl-4 border-l-2 border-blue-400 space-y-3 mt-2">
                    {q.sub_questions.map((sq) => (
                      <div key={sq.sub_question_number} className="text-sm space-y-1">
                        <div className="font-semibold text-gray-700">
                          ({sq.sub_question_number}) {sq.question_text} [{sq.marks}M]
                        </div>
                        {sq.options && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs">
                            {sq.options.map((so) => (
                              <div
                                key={so.label}
                                className={`p-1 border rounded ${
                                  sq.correct_answer === so.label ? 'bg-green-50 font-bold border-green-300' : 'bg-white'
                                }`}
                              >
                                {so.label}: {so.text}
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="text-xs text-green-700">
                          <strong>Ans:</strong> {sq.correct_answer} — {sq.explanation}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Answer Key & Explanation */}
                {q.correct_answer && (
                  <div className="text-xs text-gray-600 pt-2 border-t">
                    <span className="font-bold text-green-700">Correct Answer: {q.correct_answer}</span>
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
        <div className="bg-white p-4 rounded-lg border text-sm">
          <button
            type="button"
            onClick={() => setShowEvents(!showEvents)}
            className="flex items-center justify-between w-full font-semibold text-gray-700"
          >
            <span>Audit Trail Events ({events.length})</span>
            <span>{showEvents ? '▲ Hide' : '▼ Show'}</span>
          </button>

          {showEvents && (
            <div className="mt-3 space-y-2 border-t pt-2">
              {events.map((ev, i) => (
                <div key={i} className="text-xs p-2 bg-gray-50 rounded border flex justify-between gap-2">
                  <div>
                    <span className="font-bold text-blue-700">[{ev.node}]</span>{' '}
                    <span className="text-gray-800">{ev.summary}</span>
                  </div>
                  <div className="text-gray-400 whitespace-nowrap">
                    {ev.latency_ms > 0 && <span>{ev.latency_ms}ms • </span>}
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
