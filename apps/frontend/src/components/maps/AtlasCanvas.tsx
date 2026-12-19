import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Spinner } from '../common/Spinner';
import { loadAtlasBaseGeometry } from '../../services/atlasDataService';
import {
  ATLAS_TEXT,
  type AtlasCategoryId,
  type AtlasFeatureItem,
  type AtlasLang,
} from '../../types/atlas';
import type { IndiaAtlasEngine } from './IndiaAtlasEngine';

export interface AtlasCanvasHandle {
  resetView: (topView?: boolean) => void;
}

export interface AtlasSelectionState {
  index: number | null;
  fly: boolean;
  seq: number;
}

interface AtlasCanvasProps {
  category: AtlasCategoryId;
  items: AtlasFeatureItem[];
  selection: AtlasSelectionState;
  lang: AtlasLang;
  bordersVisible: boolean;
  quizActive: boolean;
  quizLocked: boolean;
  onPickFromMap: (index: number) => void;
  onWebGLUnavailable: () => void;
}

export const AtlasCanvas = forwardRef<AtlasCanvasHandle, AtlasCanvasProps>(function AtlasCanvas(
  {
    category,
    items,
    selection,
    lang,
    bordersVisible,
    quizActive,
    quizLocked,
    onPickFromMap,
    onWebGLUnavailable,
  },
  ref,
) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<IndiaAtlasEngine | null>(null);
  const onPickRef = useRef(onPickFromMap);

  useEffect(() => {
    onPickRef.current = onPickFromMap;
  }, [onPickFromMap]);

  const [booting, setBooting] = useState(true);
  const [engineReady, setEngineReady] = useState(false);

  useImperativeHandle(
    ref,
    () => ({
      resetView(topView = false) {
        engineRef.current?.resetView(topView);
      },
    }),
    [],
  );

  // Browser-only initialization + complete Three.js teardown on unmount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;
    let localEngine: IndiaAtlasEngine | null = null;

    const params = new URLSearchParams(window.location.search);
    const forceNoWebGL = params.get('webgl') === '0';

    (async () => {
      try {
        const [{ IndiaAtlasEngine, isWebGLSupported }, [terrain, borders]] = await Promise.all([
          import('./IndiaAtlasEngine'),
          loadAtlasBaseGeometry(),
        ]);

        if (cancelled) return;

        if (forceNoWebGL || !isWebGLSupported()) {
          setBooting(false);
          onWebGLUnavailable();
          return;
        }

        const container = containerRef.current;
        const canvas = canvasRef.current;
        const labelEl = labelRef.current;
        if (!container || !canvas || !labelEl) return;

        localEngine = new IndiaAtlasEngine({
          canvas,
          container,
          labelEl,
          terrain,
          borders,
          initialLang: lang,
          onPickItem: (idx) => onPickRef.current(idx),
        });

        engineRef.current = localEngine;
        setEngineReady(true);
        setBooting(false);
      } catch (err) {
        console.error('Atlas WebGL initialization failed, falling back to list view:', err);
        if (!cancelled) {
          setBooting(false);
          onWebGLUnavailable();
        }
      }
    })();

    return () => {
      cancelled = true;
      engineRef.current = null;
      localEngine?.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!engineReady || !engineRef.current) return;
    engineRef.current.setCategoryItems(category, items);
  }, [engineReady, category, items]);

  useEffect(() => {
    if (!engineReady || !engineRef.current) return;
    engineRef.current.setSelectedIndex(selection.index, { flyTo: selection.fly });
  }, [engineReady, selection.index, selection.fly, selection.seq]);

  useEffect(() => {
    engineRef.current?.setLanguage(lang);
  }, [engineReady, lang]);

  useEffect(() => {
    engineRef.current?.setBordersVisible(bordersVisible);
  }, [engineReady, bordersVisible]);

  useEffect(() => {
    engineRef.current?.setQuizState(quizActive, quizLocked);
  }, [engineReady, quizActive, quizLocked]);

  const t = ATLAS_TEXT[lang];

  return (
    <div ref={containerRef} className="atlas-canvas-stage">
      <canvas ref={canvasRef} className="atlas-canvas" />

      <div
        ref={labelRef}
        className={`atlas-floating-label${lang === 'hi' ? ' is-deva' : ''}`}
        style={{ display: 'none' }}
      />

      <div className={`atlas-controls-note${lang === 'hi' ? ' is-deva' : ''}`}>
        {t.controlsNote}
      </div>

      {booting && (
        <div className="atlas-loading-overlay" role="status" aria-live="polite">
          <Spinner size={38} />
          <span className={`atlas-loading-text${lang === 'hi' ? ' is-deva' : ''}`}>
            {t.loadingMap}
          </span>
        </div>
      )}
    </div>
  );
});
