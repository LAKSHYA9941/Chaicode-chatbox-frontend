'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import axios from 'axios';

const getApiBaseUrl = () => {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL || '/api';
  const trimmed = raw.replace(/\/$/, '');
  return /\/api($|\/)/.test(trimmed) ? trimmed : `${trimmed}/api`;
};

export const useTestRun = ({ token } = {}) => {
  const [runId, setRunId] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | loading | awaiting_approval | completed | rejected | degraded
  const [draft, setDraft] = useState(null);
  const [verification, setVerification] = useState(null);
  const [meta, setMeta] = useState(null);
  const [events, setEvents] = useState([]);
  const [decision, setDecision] = useState(null);
  const [error, setError] = useState(null);
  const [isSubmittingDecision, setIsSubmittingDecision] = useState(false);

  const pollingRef = useRef(null);

  const getHeaders = useCallback(() => {
    return token ? { Authorization: `Bearer ${token}` } : {};
  }, [token]);

  const fetchRunStatus = useCallback(async (id) => {
    if (!id) return;
    try {
      const baseUrl = getApiBaseUrl();
      const res = await axios.get(`${baseUrl}/tests/${id}`, { headers: getHeaders() });
      const data = res.data;
      if (data) {
        setStatus(data.status || 'awaiting_approval');
        if (data.draft) setDraft(data.draft);
        if (data.verification) setVerification(data.verification);
        if (data.meta) setMeta(data.meta);
        if (data.events) setEvents(data.events);
        if (data.decision) setDecision(data.decision);
      }
    } catch (err) {
      console.error('Failed to poll test run:', err);
    }
  }, [getHeaders]);

  const startTestRun = useCallback(async ({
    collection_name = 'science_grade_7',
    class_level = '7',
    subject = 'Science',
    chapter_number = '2',
    model = null,
  }) => {
    setError(null);
    setStatus('loading');
    setDraft(null);
    setVerification(null);
    setMeta(null);
    setEvents([]);
    setDecision(null);

    try {
      const baseUrl = getApiBaseUrl();
      const res = await axios.post(
        `${baseUrl}/tests`,
        { collection_name, class_level, subject, chapter_number, model },
        { headers: getHeaders() }
      );

      const data = res.data;
      setRunId(data.run_id);
      setStatus(data.status || 'awaiting_approval');
      setDraft(data.draft);
      setVerification(data.verification);
      setMeta(data.meta);
      setEvents(data.events || []);
      return data;
    } catch (err) {
      const msg = err.response?.data?.detail || err.response?.data?.error || err.message;
      setError(msg);
      setStatus('degraded');
      throw err;
    }
  }, [getHeaders]);

  const submitDecision = useCallback(async ({ approved, feedback = null }) => {
    if (!runId) return;
    setIsSubmittingDecision(true);
    setError(null);

    try {
      const baseUrl = getApiBaseUrl();
      const res = await axios.post(
        `${baseUrl}/tests/${runId}/decision`,
        { approved, feedback },
        { headers: getHeaders() }
      );

      const data = res.data;
      setStatus(data.status);
      if (data.draft) setDraft(data.draft);
      if (data.events) setEvents(data.events);
      if (data.decision) setDecision(data.decision);
      return data;
    } catch (err) {
      const msg = err.response?.data?.detail || err.response?.data?.error || err.message;
      setError(msg);
      throw err;
    } finally {
      setIsSubmittingDecision(false);
    }
  }, [runId, getHeaders]);

  // Polling management
  useEffect(() => {
    if (runId && status === 'loading') {
      pollingRef.current = setInterval(() => {
        fetchRunStatus(runId);
      }, 3000);
    } else if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }

    return () => {
      if (pollingRef.current) clearInterval(pollingRef.current);
    };
  }, [runId, status, fetchRunStatus]);

  return {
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
    refresh: () => fetchRunStatus(runId),
  };
};
