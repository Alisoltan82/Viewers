


// extensions/mammo/src/custompanel.tsx
import React, { useState } from 'react';
import { Typography } from '@ohif/ui';

const MIDDLEWARE_URL = 'http://localhost:8000';

const CustomPanel = ({ servicesManager }) => {
  const [loading, setLoading] = useState(false);

  const handlePrediction = async () => {
    const {
      displaySetService,
      studyMetadataManager,
      hangingProtocolService,
      viewportGridService,
      uiNotificationService,
    } = servicesManager.services;

    const displaySets = displaySetService?.getActiveDisplaySets?.() || [];
    const studyInstanceUID = displaySets?.[0]?.StudyInstanceUID;

    if (!studyInstanceUID) {
      uiNotificationService?.show({
        title: 'No study',
        message: 'Could not find StudyInstanceUID.',
        type: 'warning',
      });
      return;
    }

    setLoading(true);

    // short info toast
    uiNotificationService?.show({
      id: 'bg-progress',
      title: 'Bio-Grid',
      message: `Study ${studyInstanceUID} sent.`,
      type: 'info',
      autoClose: 1500,
    });

    // sticky “running” toast
    uiNotificationService?.show({
      id: 'bg-running',
      title: 'Bio-Grid screening…',
      message: 'Running AI pipeline (this can take a moment).',
      type: 'info',
      autoClose: 0,
    });

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 120000);

      const res = await fetch(`${MIDDLEWARE_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studyInstanceUID }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || 'Prediction failed');
      }
      const data = await res.json();

      // refresh viewer to pick up SC/SR
      await studyMetadataManager.refreshMetadata([studyInstanceUID]);
      await displaySetService.hydrateDerivedDisplaySets(studyInstanceUID);
      displaySetService.invalidateStudy?.(studyInstanceUID);
      await hangingProtocolService.run({ primaryStudyInstanceUID: studyInstanceUID });
      viewportGridService.setActiveViewportIndex?.(0);

      // close sticky toast
      uiNotificationService?.hide({ id: 'bg-running' });

      // success toast
      const scCount = Array.isArray(data?.sc_paths) ? data.sc_paths.length : 0;
      const hasSR = Boolean(data?.sr);
      uiNotificationService?.show({
        title: 'Screening complete',
        message: `Received ${scCount} SC${hasSR ? ' + 1 SR' : ''} — viewer refreshed.`,
        type: 'success',
        autoClose: 4000,
      });
    } catch (err) {
      console.error('❌ Prediction failed:', err);
      uiNotificationService?.hide({ id: 'bg-running' });
      uiNotificationService?.show({
        title: 'Prediction failed',
        message: String((err as any)?.message || err),
        type: 'error',
        autoClose: 6000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <Typography variant="h5" gutterBottom>Predict Panel</Typography>
      <Typography variant="body1" paragraph>
        This panel triggers the AI model for prediction.
      </Typography>

      <button
        style={{
          padding: '10px 16px',
          backgroundColor: '#3f51b5',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '1rem',
        }}
        onClick={handlePrediction}
        disabled={loading}
      >
        {loading ? 'Running Prediction…' : 'Run Prediction'}
      </button>
    </div>
  );
};

export default CustomPanel;




