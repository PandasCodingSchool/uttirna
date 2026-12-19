import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  ATLAS_CATEGORY_MAP,
  getItemName,
  type AtlasBordersData,
  type AtlasCategoryId,
  type AtlasFeatureItem,
  type AtlasLang,
  type AtlasTerrainData,
} from '../../types/atlas';

const HIGHLIGHT_COLOR = 0xe11d48;
const LON_SCALE = 0.92;

export function isWebGLSupported(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    if (!window.WebGLRenderingContext) return false;
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

interface RenderedFeature {
  index: number;
  data: AtlasFeatureItem;
  mat: T.MeshBasicMaterial;
  meshes: T.Mesh[];
  anchor: T.Vector3;
  pickPoints: T.Vector3[];
}

export interface IndiaAtlasEngineOptions {
  canvas: HTMLCanvasElement;
  container: HTMLElement;
  labelEl: HTMLElement;
  terrain: AtlasTerrainData;
  borders: AtlasBordersData;
  initialLang: AtlasLang;
  onPickItem: (index: number) => void;
}

export class IndiaAtlasEngine {
  private canvas: HTMLCanvasElement;
  private container: HTMLElement;
  private labelEl: HTMLElement;
  private bordersData: AtlasBordersData;
  private onPickItem: (index: number) => void;

  private ren: T.WebGLRenderer;
  private scene: T.Scene;
  private cam: T.PerspectiveCamera;
  private ctl: OrbitControls;

  private terrainGeo: T.PlaneGeometry;
  private terrainMat: T.MeshLambertMaterial;
  private terrainTex: T.CanvasTexture;
  private wallGeo: T.BufferGeometry;
  private wallMat: T.MeshLambertMaterial;
  private bordersGeo: T.BufferGeometry;
  private bordersMat: T.LineBasicMaterial;
  private bordersMesh: T.LineSegments;

  private layerGroup: T.Group;
  private stateHighlightGroup: T.Group | null = null;

  private currentCat: AtlasCategoryId = 'rivers';
  private lang: AtlasLang;
  private features: RenderedFeature[] = [];
  private selectedIndex: number | null = null;
  private hoveredFeature: RenderedFeature | null = null;
  private quizActive = false;
  private quizLocked = false;

  private goal: { t: T.Vector3; p: T.Vector3 } | null = null;
  private pointerDownPos: [number, number] | null = null;
  private stageWidth = 1;
  private stageHeight = 1;
  private projVec = new T.Vector3();
  private resizeObserver: ResizeObserver | null = null;
  private disposed = false;

  private projectV: (lon: number, lat: number, up?: number) => T.Vector3;

  constructor(opts: IndiaAtlasEngineOptions) {
    this.canvas = opts.canvas;
    this.container = opts.container;
    this.labelEl = opts.labelEl;
    this.bordersData = opts.borders;
    this.lang = opts.initialLang;
    this.onPickItem = opts.onPickItem;

    const { w, h, lon0, lat0, lon1, lat1 } = opts.terrain.grid;
    const elev = Uint8Array.from(atob(opts.terrain.elev), (c) => c.charCodeAt(0));

    const X = (lon: number) => (lon - (lon0 + lon1) / 2) * LON_SCALE;
    const Z = (lat: number) => -(lat - (lat0 + lat1) / 2);
    const H = (lon: number, lat: number) => {
      const x = Math.max(0, Math.min(w - 1.001, ((lon - lon0) / (lon1 - lon0)) * (w - 1)));
      const y = Math.max(0, Math.min(h - 1.001, ((lat1 - lat) / (lat1 - lat0)) * (h - 1)));
      const i = x | 0;
      const j = y | 0;
      const a = x - i;
      const b = y - j;
      const e = (ix: number, jy: number) => elev[jy * w + ix];
      const interp =
        (e(i, j) * (1 - a) + e(i + 1, j) * a) * (1 - b) +
        (e(i, j + 1) * (1 - a) + e(i + 1, j + 1) * a) * b;
      return 0.25 + Math.pow(interp / 255, 0.75) * 2.6;
    };
    this.projectV = (lon: number, lat: number, up = 0) =>
      new T.Vector3(X(lon), H(lon, lat) + up, Z(lat));

    this.ren = new T.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true });
    this.ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    this.scene = new T.Scene();
    this.cam = new T.PerspectiveCamera(40, 1, 0.1, 500);
    this.ctl = new OrbitControls(this.cam, this.canvas);
    this.ctl.enableDamping = true;
    this.ctl.maxPolarAngle = 1.35;
    this.ctl.minDistance = 8;
    this.ctl.maxDistance = 110;

    this.scene.add(new T.HemisphereLight(0xffffff, 0x334455, 1.6));
    const sun = new T.DirectionalLight(0xffffff, 1.6);
    sun.position.set(-20, 18, 8);
    this.scene.add(sun);

    // 1. Hypsometric terrain texture & displaced mesh
    const cv = document.createElement('canvas');
    cv.width = 2048;
    cv.height = Math.round((2048 * (lat1 - lat0)) / ((lon1 - lon0) * LON_SCALE));
    const g = cv.getContext('2d')!;
    g.beginPath();
    for (const ring of opts.terrain.india) {
      ring.forEach(([o, a], idx) => {
        const px = ((o - lon0) / (lon1 - lon0)) * cv.width;
        const py = ((lat1 - a) / (lat1 - lat0)) * cv.height;
        if (idx === 0) g.moveTo(px, py);
        else g.lineTo(px, py);
      });
      g.closePath();
    }
    g.save();
    g.clip('evenodd');

    const small = document.createElement('canvas');
    small.width = w;
    small.height = h;
    const sg = small.getContext('2d')!;
    const im = sg.createImageData(w, h);
    const stops: [number, [number, number, number]][] = [
      [0, [86, 140, 82]],
      [12, [132, 160, 88]],
      [30, [178, 160, 100]],
      [70, [150, 112, 78]],
      [130, [128, 100, 92]],
      [175, [235, 238, 242]],
      [255, [255, 255, 255]],
    ];
    elev.forEach((v, k) => {
      let idx = 1;
      while (idx < stops.length - 1 && v > stops[idx][0]) idx++;
      const [a, c] = stops[idx - 1];
      const [b, d] = stops[idx];
      const t = (v - a) / (b - a);
      for (let n = 0; n < 3; n++) {
        im.data[k * 4 + n] = c[n] + (d[n] - c[n]) * t;
      }
      im.data[k * 4 + 3] = 255;
    });
    sg.putImageData(im, 0, 0);
    g.drawImage(small, 0, 0, cv.width, cv.height);
    g.restore();
    g.strokeStyle = '#fff';
    g.lineWidth = 2;
    g.stroke();

    this.terrainGeo = new T.PlaneGeometry(1, 1, w - 1, h - 1);
    const posAttr = this.terrainGeo.attributes.position;
    for (let k = 0; k < posAttr.count; k++) {
      const lon = lon0 + ((k % w) / (w - 1)) * (lon1 - lon0);
      const lat = lat1 - (Math.floor(k / w) / (h - 1)) * (lat1 - lat0);
      posAttr.setXYZ(k, X(lon), H(lon, lat), Z(lat));
    }
    this.terrainGeo.computeVertexNormals();
    this.terrainTex = new T.CanvasTexture(cv);
    this.terrainTex.colorSpace = T.SRGBColorSpace;
    this.terrainTex.anisotropy = 8;
    this.terrainMat = new T.MeshLambertMaterial({
      map: this.terrainTex,
      alphaTest: 0.5,
      side: T.DoubleSide,
    });
    this.scene.add(new T.Mesh(this.terrainGeo, this.terrainMat));

    // 2. State borders line segments
    const bp: number[] = [];
    for (const r of opts.borders.states) {
      for (let i = 0; i < r.length - 1; i++) {
        const [a, b] = r[i];
        const [c, d] = r[i + 1];
        const n = Math.ceil(Math.hypot(c - a, d - b) / 0.12) || 1;
        for (let k = 0; k < n; k++) {
          for (const q of [k, k + 1]) {
            const pt = this.projectV(a + ((c - a) * q) / n, b + ((d - b) * q) / n, 0.05);
            bp.push(pt.x, pt.y, pt.z);
          }
        }
      }
    }
    this.bordersGeo = new T.BufferGeometry();
    this.bordersGeo.setAttribute('position', new T.Float32BufferAttribute(bp, 3));
    this.bordersMat = new T.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.7,
    });
    this.bordersMesh = new T.LineSegments(this.bordersGeo, this.bordersMat);
    this.scene.add(this.bordersMesh);

    // 3. Extruded perimeter side wall
    const wp: number[] = [];
    for (const r of opts.terrain.india) {
      for (let i = 0; i < r.length; i++) {
        const [a, b] = r[i];
        const [c, d] = r[(i + 1) % r.length];
        const n = Math.ceil(Math.hypot(c - a, d - b) / 0.1) || 1;
        for (let k = 0; k < n; k++) {
          const x = a + ((c - a) * k) / n;
          const y = b + ((d - b) * k) / n;
          const u = a + ((c - a) * (k + 1)) / n;
          const v = b + ((d - b) * (k + 1)) / n;
          const A = this.projectV(x, y);
          const B = this.projectV(u, v);
          wp.push(A.x, A.y, A.z, A.x, -0.7, A.z, B.x, B.y, B.z);
          wp.push(B.x, B.y, B.z, A.x, -0.7, A.z, B.x, -0.7, B.z);
        }
      }
    }
    this.wallGeo = new T.BufferGeometry();
    this.wallGeo.setAttribute('position', new T.Float32BufferAttribute(wp, 3));
    this.wallGeo.computeVertexNormals();
    this.wallMat = new T.MeshLambertMaterial({ color: 0x9a7b60, side: T.DoubleSide });
    this.scene.add(new T.Mesh(this.wallGeo, this.wallMat));

    this.layerGroup = new T.Group();
    this.scene.add(this.layerGroup);

    // Sizing, events, initial camera & render loop
    this.updateSize();
    this.resizeObserver = new ResizeObserver(() => this.updateSize());
    this.resizeObserver.observe(this.container);
    window.addEventListener('resize', this.handleWindowResize);

    this.canvas.addEventListener('pointerdown', this.handlePointerDown);
    this.canvas.addEventListener('pointerup', this.handlePointerUp);
    this.canvas.addEventListener('pointermove', this.handlePointerMove);
    this.canvas.addEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.addEventListener('wheel', this.handleWheel, { passive: true });

    this.resetView(false, true);
    this.ren.setAnimationLoop(this.tick);
  }

  private isCompactLayout(): boolean {
    return window.innerWidth <= 700 || this.stageWidth <= 680;
  }

  private handleWindowResize = () => {
    this.updateSize();
  };

  public updateSize(): void {
    if (this.disposed) return;
    const rect = this.container.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    this.stageWidth = w;
    this.stageHeight = h;

    this.ren.setSize(w, h, false);
    this.cam.aspect = w / h;
    const compact = this.isCompactLayout();
    this.cam.setViewOffset(w, h, compact ? 0 : -155, compact ? h * 0.22 : 0, w, h);
    this.cam.updateProjectionMatrix();
  }

  private clearLayerGroup(): void {
    const disposedMats = new Set<T.Material>();
    this.layerGroup.traverse((obj) => {
      const mesh = obj as T.Mesh;
      mesh.geometry?.dispose();
      if (mesh.material) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => {
          if (!disposedMats.has(m)) {
            disposedMats.add(m);
            m.dispose();
          }
        });
      }
    });
    this.layerGroup.clear();
  }

  private clearStateHighlight(): void {
    if (!this.stateHighlightGroup) return;
    this.scene.remove(this.stateHighlightGroup);
    const disposedMats = new Set<T.Material>();
    this.stateHighlightGroup.traverse((obj) => {
      const mesh = obj as T.Mesh;
      mesh.geometry?.dispose();
      if (mesh.material) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => {
          if (!disposedMats.has(m)) {
            disposedMats.add(m);
            m.dispose();
          }
        });
      }
    });
    this.stateHighlightGroup = null;
  }

  public setCategoryItems(category: AtlasCategoryId, rawItems: AtlasFeatureItem[]): void {
    if (this.disposed) return;
    this.currentCat = category;
    this.selectedIndex = null;
    this.hoveredFeature = null;
    this.clearStateHighlight();
    this.clearLayerGroup();

    const baseColor = ATLAS_CATEGORY_MAP[category].colorInt;
    const pinScale = rawItems.length > 40 ? 0.65 : 1;

    this.features = rawItems.map((d, index) => {
      const mat = new T.MeshBasicMaterial({ color: baseColor });
      const meshes: T.Mesh[] = [];
      let anchor = new T.Vector3();
      const pickPoints: T.Vector3[] = [];

      const addMesh = (geo: T.BufferGeometry, pos?: T.Vector3) => {
        const mesh = new T.Mesh(geo, mat);
        if (pos) mesh.position.copy(pos);
        this.layerGroup.add(mesh);
        meshes.push(mesh);
      };

      if (d.lines && d.lines.length > 0) {
        for (const line of d.lines) {
          const pts: T.Vector3[] = [];
          for (let i = 0; i < line.length - 1; i++) {
            const [x0, y0] = line[i];
            const [x1, y1] = line[i + 1];
            const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.12) || 1;
            for (let k = 0; k < n; k++) {
              pts.push(this.projectV(x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n, 0.1));
            }
          }
          const last = line[line.length - 1];
          pts.push(this.projectV(last[0], last[1], 0.1));
          if (pts.length > 1) {
            addMesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), pts.length * 2, 0.07, 5));
          }
          for (const [lx, ly] of line) {
            pickPoints.push(this.projectV(lx, ly, 0.1));
          }
        }
        const longest = d.lines.reduce((a, b) => (b.length > a.length ? b : a));
        const mid = longest[longest.length >> 1];
        anchor = this.projectV(mid[0], mid[1], 0.2);
      } else if (d.nopin) {
        anchor = this.projectV(d.lon ?? 78, d.lat ?? 22, 0.6);
      } else {
        const lon = d.lon ?? 78;
        const lat = d.lat ?? 22;
        const base = this.projectV(lon, lat);
        addMesh(
          new T.CylinderGeometry(0.04, 0.04, 1, 6),
          base.clone().add(new T.Vector3(0, 0.5, 0)),
        );
        addMesh(
          new T.SphereGeometry(0.24 * pinScale, 12, 10),
          base.clone().add(new T.Vector3(0, 1.1, 0)),
        );
        anchor = base.clone().add(new T.Vector3(0, 1.3, 0));
        pickPoints.push(this.projectV(lon, lat, 1.1), this.projectV(lon, lat, 0.4));
      }

      return { index, data: d, mat, meshes, anchor, pickPoints };
    });
  }

  private applyPaint(): void {
    this.clearStateHighlight();
    const baseColor = ATLAS_CATEGORY_MAP[this.currentCat].colorInt;

    for (const feat of this.features) {
      const isSel = feat.index === this.selectedIndex;
      feat.mat.color.setHex(isSel ? HIGHLIGHT_COLOR : baseColor);
    }

    if (this.selectedIndex !== null) {
      const sel = this.features[this.selectedIndex];
      if (sel && sel.data.nopin && sel.data.st) {
        const rings = this.bordersData.stateShapes[sel.data.st];
        if (rings && rings.length > 0) {
          const grp = new T.Group();
          const hlMat = new T.MeshBasicMaterial({ color: HIGHLIGHT_COLOR });
          for (const ring of rings) {
            const pts = ring.map((q) => this.projectV(q[0], q[1], 0.12));
            if (pts.length > 2) {
              grp.add(
                new T.Mesh(
                  new T.TubeGeometry(new T.CatmullRomCurve3(pts, true), pts.length * 2, 0.07, 4, true),
                  hlMat,
                ),
              );
            }
          }
          this.stateHighlightGroup = grp;
          this.scene.add(grp);
        }
      }
    }
  }

  public setSelectedIndex(index: number | null, opts?: { flyTo?: boolean }): void {
    if (this.disposed) return;
    this.selectedIndex = index;
    this.applyPaint();

    if (index !== null && opts?.flyTo) {
      const feat = this.features[index];
      if (feat) {
        const compact = this.isCompactLayout();
        const isLine = Boolean(feat.data.lines);
        const targetDist = compact ? (isLine ? 80 : 60) : isLine ? 38 : 26;
        const dist = Math.min(this.cam.position.distanceTo(this.ctl.target), targetDist);
        const dir = this.cam.position.clone().sub(this.ctl.target).setLength(dist);
        this.goal = {
          t: feat.anchor.clone(),
          p: feat.anchor.clone().add(dir),
        };
      }
    }
  }

  public setLanguage(lang: AtlasLang): void {
    this.lang = lang;
  }

  public setQuizState(active: boolean, locked: boolean): void {
    this.quizActive = active;
    this.quizLocked = locked;
    if (active) {
      this.hoveredFeature = null;
      this.canvas.style.cursor = 'pointer';
    }
  }

  public setBordersVisible(visible: boolean): void {
    if (this.disposed) return;
    this.bordersMesh.visible = visible;
  }

  public resetView(topView = false, immediate = false): void {
    if (this.disposed) return;
    const f = this.isCompactLayout() ? 92 : 46;
    const target = new T.Vector3(0, 0, 0);
    const pos = new T.Vector3(0, topView ? f : f * 0.82, topView ? 0.01 : f * 0.58);
    if (immediate) {
      this.ctl.target.copy(target);
      this.cam.position.copy(pos);
      this.ctl.update();
      this.goal = null;
    } else {
      this.goal = { t: target, p: pos };
    }
  }

  private findNearestFeature(clientX: number, clientY: number): RenderedFeature | null {
    const rect = this.container.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;

    let best: RenderedFeature | null = null;
    let bestDist = 18;

    for (const feat of this.features) {
      if (feat.pickPoints.length === 0) continue;
      for (const v of feat.pickPoints) {
        this.projVec.copy(v).project(this.cam);
        if (this.projVec.z > 1) continue;
        const sx = ((this.projVec.x + 1) / 2) * this.stageWidth;
        const sy = ((1 - this.projVec.y) / 2) * this.stageHeight;
        const d = Math.hypot(sx - localX, sy - localY);
        if (d < bestDist) {
          bestDist = d;
          best = feat;
        }
      }
    }
    return best;
  }

  private handlePointerDown = (e: PointerEvent) => {
    this.goal = null;
    this.pointerDownPos = [e.clientX, e.clientY];
  };

  private handlePointerUp = (e: PointerEvent) => {
    if (
      this.pointerDownPos &&
      Math.hypot(e.clientX - this.pointerDownPos[0], e.clientY - this.pointerDownPos[1]) < 6 &&
      !this.quizLocked
    ) {
      const hit = this.findNearestFeature(e.clientX, e.clientY);
      if (hit) {
        this.onPickItem(hit.index);
      }
    }
    this.pointerDownPos = null;
  };

  private handlePointerMove = (e: PointerEvent) => {
    if (e.buttons || this.quizActive) {
      this.hoveredFeature = null;
      this.canvas.style.cursor = this.quizActive ? 'crosshair' : 'grab';
      return;
    }
    this.hoveredFeature = this.findNearestFeature(e.clientX, e.clientY);
    this.canvas.style.cursor = this.hoveredFeature ? 'pointer' : 'grab';
  };

  private handlePointerLeave = () => {
    this.hoveredFeature = null;
  };

  private handleWheel = () => {
    this.goal = null;
  };

  private tick = () => {
    if (this.disposed) return;

    if (this.goal) {
      this.ctl.target.lerp(this.goal.t, 0.08);
      this.cam.position.lerp(this.goal.p, 0.08);
      if (this.cam.position.distanceTo(this.goal.p) < 0.05) {
        this.goal = null;
      }
    }

    this.ctl.update();
    this.ren.render(this.scene, this.cam);

    const selectedFeat =
      this.selectedIndex !== null ? (this.features[this.selectedIndex] ?? null) : null;
    const labelFeat = this.quizActive
      ? this.quizLocked
        ? selectedFeat
        : null
      : (this.hoveredFeature ?? selectedFeat);

    if (labelFeat) {
      this.projVec.copy(labelFeat.anchor).project(this.cam);
      const sx = ((this.projVec.x + 1) / 2) * this.stageWidth;
      const sy = ((1 - this.projVec.y) / 2) * this.stageHeight;
      if (
        this.projVec.z <= 1 &&
        sx >= -40 &&
        sx <= this.stageWidth + 40 &&
        sy >= -20 &&
        sy <= this.stageHeight + 20
      ) {
        this.labelEl.style.display = 'block';
        this.labelEl.style.left = `${sx}px`;
        this.labelEl.style.top = `${sy}px`;
        this.labelEl.textContent = labelFeat.data.nopin
          ? (labelFeat.data.st ?? getItemName(labelFeat.data, this.lang))
          : getItemName(labelFeat.data, this.lang);
      } else {
        this.labelEl.style.display = 'none';
      }
    } else {
      this.labelEl.style.display = 'none';
    }
  };

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    this.ren.setAnimationLoop(null);

    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    window.removeEventListener('resize', this.handleWindowResize);

    this.canvas.removeEventListener('pointerdown', this.handlePointerDown);
    this.canvas.removeEventListener('pointerup', this.handlePointerUp);
    this.canvas.removeEventListener('pointermove', this.handlePointerMove);
    this.canvas.removeEventListener('pointerleave', this.handlePointerLeave);
    this.canvas.removeEventListener('wheel', this.handleWheel);

    this.clearStateHighlight();
    this.clearLayerGroup();

    this.terrainGeo.dispose();
    this.terrainMat.dispose();
    this.terrainTex.dispose();
    this.wallGeo.dispose();
    this.wallMat.dispose();
    this.bordersGeo.dispose();
    this.bordersMat.dispose();

    this.ctl.dispose();
    this.ren.dispose();
  }
}
