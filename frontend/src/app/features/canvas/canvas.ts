import {
  afterNextRender,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  inject,
  signal,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-canvas',
  standalone: true,
  templateUrl: './canvas.html',
  styleUrl: './canvas.scss',
})
export class Canvas implements OnDestroy {
  private readonly zone = inject(NgZone);
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('gridCanvas');

  // Tamaño fijo del lienzo (para el backend de 1000x1000, cambia solo estas dos)
  readonly gridCols = 1600;
  readonly gridRows = 900;
  readonly baseCellSize = 10;

  // El índice 0 es el color "vacío" y hace de borrador
  readonly palette = [
    '#ffffff', '#ef4444', '#f97316', '#eab308', '#22c55e',
    '#06b6d4', '#2563eb', '#8b5cf6', '#0f172a',
  ];
  readonly selected = signal(1);
  readonly tool = signal<'paint' | 'pan'>('paint');

  private readonly cells = new Uint8Array(this.gridCols * this.gridRows);
  private layer!: HTMLCanvasElement;
  private layerCtx!: CanvasRenderingContext2D;

  private offsetX = 0;
  private offsetY = 0;
  private scale = 1;
  private minScale = 0.1;
  private readonly maxScale = 5;

  private mode: 'none' | 'paint' | 'pan' = 'none';
  private lastX = 0;
  private lastY = 0;
  private frame = 0;
  private resizeObserver?: ResizeObserver;

  constructor() {
    afterNextRender(() =>this.init())
  }
  private init(): void {
    const canvas = this.canvasRef().nativeElement;

    // Capa de 1 píxel por celda
    this.layer = document.createElement('canvas');
    this.layer.width = this.gridCols;
    this.layer.height = this.gridRows;
    this.layerCtx = this.layer.getContext('2d')!;
    this.layerCtx.fillStyle = this.palette[0];
    this.layerCtx.fillRect(0, 0, this.gridCols, this.gridRows);

    this.zone.runOutsideAngular(() => {
      canvas.addEventListener('pointerdown', this.onPointerDown);
      canvas.addEventListener('pointermove', this.onPointerMove);
      canvas.addEventListener('pointerup', this.onPointerUp);
      canvas.addEventListener('pointercancel', this.onPointerUp);
      canvas.addEventListener('wheel', this.onWheel, { passive: false });
      canvas.addEventListener('contextmenu', (e) => e.preventDefault());

      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(canvas.parentElement!);
    });

    this.resize();
    this.fitToView();
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    if (this.frame) cancelAnimationFrame(this.frame);
  }

  /** Ajusta el zoom para ver todo el lienzo y lo centra. */
  fitToView(): void {
    this.minScale = this.computeFitScale();
    this.scale = this.minScale;
    this.offsetX = 0;
    this.offsetY = 0;
    this.clampOffsets();
    this.requestRender();
  }

  // ---------- Eventos ----------

  private onPointerDown = (e: PointerEvent): void => {
    const { x, y } = this.pos(e);
    this.lastX = x;
    this.lastY = y;
    this.canvasRef().nativeElement.setPointerCapture(e.pointerId);

    const wantsPan = e.button === 1 || e.button === 2 || e.altKey || this.tool() === 'pan';
    if (wantsPan) {
      this.mode = 'pan';
    } else if (e.button === 0) {
      this.mode = 'paint';
      this.paintAt(x, y);
    }
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (this.mode === 'none') return;
    const { x, y } = this.pos(e);

    if (this.mode === 'pan') {
      this.offsetX += x - this.lastX;
      this.offsetY += y - this.lastY;
      this.clampOffsets();
      this.requestRender();
    } else {
      this.paintAt(x, y);
    }
    this.lastX = x;
    this.lastY = y;
  };

  private onPointerUp = (e: PointerEvent): void => {
    this.mode = 'none';
    const canvas = this.canvasRef().nativeElement;
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
  };

  private onWheel = (e: WheelEvent): void => {
    e.preventDefault();
    const { x, y } = this.pos(e);

    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    const next = Math.min(this.maxScale, Math.max(this.minScale, this.scale * factor));
    if (next === this.scale) return;

    // Mantener fijo el punto bajo el cursor
    const worldX = (x - this.offsetX) / this.scale;
    const worldY = (y - this.offsetY) / this.scale;
    this.scale = next;
    this.offsetX = x - worldX * this.scale;
    this.offsetY = y - worldY * this.scale;

    this.clampOffsets();
    this.requestRender();
  };

  // ---------- Lógica ----------

  private paintAt(px: number, py: number): void {
    const cell = this.baseCellSize * this.scale;
    const col = Math.floor((px - this.offsetX) / cell);
    const row = Math.floor((py - this.offsetY) / cell);

    // Fuera del lienzo no se pinta
    if (col < 0 || row < 0 || col >= this.gridCols || row >= this.gridRows) return;

    const index = row * this.gridCols + col;
    const color = this.selected();
    if (this.cells[index] === color) return;

    this.cells[index] = color;
    this.layerCtx.fillStyle = this.palette[color];
    this.layerCtx.fillRect(col, row, 1, 1);
    this.requestRender();
  }

  private pos(e: MouseEvent): { x: number; y: number } {
    const rect = this.canvasRef().nativeElement.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  private computeFitScale(): number {
    const c = this.canvasRef().nativeElement;
    return Math.min(
      c.width / (this.gridCols * this.baseCellSize),
      c.height / (this.gridRows * this.baseCellSize),
    );
  }

  private resize(): void {
    const canvas = this.canvasRef().nativeElement;
    const parent = canvas.parentElement!;
    canvas.width = parent.clientWidth;
    canvas.height = parent.clientHeight;

    this.minScale = this.computeFitScale();
    this.scale = Math.max(this.scale, this.minScale);
    this.clampOffsets();
    this.requestRender();
  }

  /** Impide sacar el lienzo de la vista; si cabe entero en un eje, lo centra. */
  private clampOffsets(): void {
    const canvas = this.canvasRef().nativeElement;
    const cell = this.baseCellSize * this.scale;
    const worldW = this.gridCols * cell;
    const worldH = this.gridRows * cell;

    this.offsetX = worldW <= canvas.width
      ? (canvas.width - worldW) / 2
      : Math.min(0, Math.max(canvas.width - worldW, this.offsetX));

    this.offsetY = worldH <= canvas.height
      ? (canvas.height - worldH) / 2
      : Math.min(0, Math.max(canvas.height - worldH, this.offsetY));
  }

  private requestRender(): void {
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      this.render();
    });
  }

  private render(): void {
    const canvas = this.canvasRef().nativeElement;
    const ctx = canvas.getContext('2d')!;
    const cell = this.baseCellSize * this.scale;
    const worldW = this.gridCols * cell;
    const worldH = this.gridRows * cell;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Lienzo completo escalado, sin suavizado
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(this.layer, this.offsetX, this.offsetY, worldW, worldH);

    // 2. Líneas de cuadrícula, solo con zoom suficiente y solo dentro del lienzo
    if (cell >= 8) {
      const startCol = Math.max(0, Math.floor(-this.offsetX / cell));
      const endCol = Math.min(this.gridCols, Math.ceil((canvas.width - this.offsetX) / cell));
      const startRow = Math.max(0, Math.floor(-this.offsetY / cell));
      const endRow = Math.min(this.gridRows, Math.ceil((canvas.height - this.offsetY) / cell));

      const top = Math.max(0, this.offsetY);
      const bottom = Math.min(canvas.height, this.offsetY + worldH);
      const left = Math.max(0, this.offsetX);
      const right = Math.min(canvas.width, this.offsetX + worldW);

      ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = startCol; c <= endCol; c++) {
        const x = Math.round(this.offsetX + c * cell) + 0.5;
        ctx.moveTo(x, top);
        ctx.lineTo(x, bottom);
      }
      for (let r = startRow; r <= endRow; r++) {
        const y = Math.round(this.offsetY + r * cell) + 0.5;
        ctx.moveTo(left, y);
        ctx.lineTo(right, y);
      }
      ctx.stroke();
    }

    // 3. Borde del lienzo
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.strokeRect(this.offsetX, this.offsetY, worldW, worldH);
  }
}