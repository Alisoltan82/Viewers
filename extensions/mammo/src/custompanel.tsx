// Remove all commented-out versions and experiments.
// File now starts with only the active implementation:

import { Typography } from '@ohif/ui';
import React, { useState } from 'react';

// 🔧 FastAPI middleware base URL
const MIDDLEWARE_URL = 'http://localhost:8000';

const CustomPanel = ({ servicesManager }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handlePrediction = async () => {
    setError(null);
    setResult(null);

    const displaySets =
      servicesManager?.services?.displaySetService?.getActiveDisplaySets?.();
    const studyInstanceUID = displaySets?.[0]?.StudyInstanceUID;

    if (!studyInstanceUID) {
      alert('❌ StudyInstanceUID not found');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${MIDDLEWARE_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studyInstanceUID }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`❌ Server error: ${errorText}`);
      }

      const data = await response.json();
      setResult(data);

      const { studyMetadataManager, displaySetService } =
        servicesManager.services;
      await studyMetadataManager.refreshMetadata([studyInstanceUID]);
      displaySetService.hydrateDerivedDisplaySets(studyInstanceUID);
    } catch (err) {
      console.error('❌ Prediction failed:', err);
      setError(err.message || 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <Typography variant="h5" gutterBottom>
        Predict Panel
      </Typography>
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
        {loading ? 'Running Prediction...' : 'Run Prediction'}
      </button>

      {error && (
        <div style={{ color: 'red', marginBottom: '1rem' }}>
          <Typography variant="body2">Error: {error}</Typography>
        </div>
      )}

      {result && (
        <>
          <Typography variant="subtitle1" style={{ fontWeight: 'bold' }}>
            Right Side
          </Typography>
          <ul style={{ marginTop: 4, marginBottom: 0, paddingLeft: 16 }}>
            <li>
              <Typography variant="body2">
                BIRADS: {result.right?.birads ?? 'N/A'}
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                Density: {result.right?.density ?? 'N/A'}
              </Typography>
            </li>
          </ul>

          <Typography variant="subtitle1" style={{ fontWeight: 'bold' }}>
            Left Side
          </Typography>
          <ul style={{ marginTop: 4, marginBottom: 0, paddingLeft: 16 }}>
            <li>
              <Typography variant="body2">
                BIRADS: {result.left?.birads ?? 'N/A'}
              </Typography>
            </li>
            <li>
              <Typography variant="body2">
                Density: {result.left?.density ?? 'N/A'}
              </Typography>
            </li>
          </ul>

          {result.detections?.length > 0 && (
            <>
              <Typography variant="subtitle1" style={{ fontWeight: 'bold' }}>
                Detections
              </Typography>
              <ul style={{ marginTop: 4, marginBottom: 0, paddingLeft: 16 }}>
                {result.detections.map((text, i) => (
                  <li key={i}>
                    <Typography variant="body2">{text}</Typography>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default CustomPanel;

import { Typography } from '@ohif/ui';
import React, { useState } from 'react';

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

    // toast: study sent
    uiNotificationService?.show({
      id: 'bg-progress',
      title: 'Bio-Grid',
      message: `Study ${studyInstanceUID} sent.`,
      type: 'info',
      autoClose: 1500,
    });

    // sticky “screening...” toast
    uiNotificationService?.show({
      id: 'bg-running',
      title: 'Bio-Grid screening…',
      message: 'Running AI pipeline (this can take a moment).',
      type: 'info',
      autoClose: 0, // sticky until we close it
    });

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 120000); // 2 min timeout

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

      // 1) Refresh metadata for the study (so new SC/SR appear)
      await studyMetadataManager.refreshMetadata([studyInstanceUID]);

      // 2) Re-hydrate/derive display sets (so viewers pick them up)
      await displaySetService.hydrateDerivedDisplaySets(studyInstanceUID);

      // 3) (defensive) mark study dirty so lists are rebuilt
      displaySetService.invalidateStudy?.(studyInstanceUID);

      // 4) Re-run hanging protocols to place new series cleanly
      await hangingProtocolService.run({
        primaryStudyInstanceUID: studyInstanceUID,
      });

      // 5) Ensure a viewport is active (prevents blank screen edge-cases)
      viewportGridService.setActiveViewportIndex?.(0);

      // close sticky
      uiNotificationService?.hide({ id: 'bg-running' });

      // done toast
      const scCount = Array.isArray(data?.sc_paths) ? data.sc_paths.length : 0;
      uiNotificationService?.show({
        title: 'Screening complete',
        message: `Received ${scCount} SC ${data?.sr ? '+ 1 SR ' : ''}—viewer refreshed.`,
        type: 'success',
    } catch (err) {
      console.error('❌ Prediction failed:', err);
      uiNotificationService?.hide({ id: 'bg-running' });
      uiNotificationService?.show({
        title: 'Prediction failed',
        message: String(err?.message || err),
        type: 'error',
        autoClose: 6000,
      });        title: 'Prediction failed',
        message: String(err?.message || err),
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
      {/* Intentionally no text area or result block per your request */}
    </div>
  );
};

export default CustomPanel;



