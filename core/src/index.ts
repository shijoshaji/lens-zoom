export interface LensZoomOptions {
    zoom?: number;
    lensSize?: number;
    lensColor?: string;
    borderColor?: string;
}

export class LensZoom {
    private element: HTMLElement;
    private lens: HTMLElement | null = null;
    private options: LensZoomOptions;
    private isZooming = false;
    private cleanupFns: (() => void)[] = [];

    constructor(element: string | HTMLElement, options: LensZoomOptions = {}) {
        let el = typeof element === 'string'
            ? document.querySelector(element) as HTMLElement
            : element;

        this.options = {
            zoom: 2,
            lensSize: 100,
            lensColor: 'rgba(255, 255, 255, 0.4)',
            borderColor: '#000',
            ...options
        };

        if (!el) {
            console.warn('LensZoom: Element not found');
            // @ts-ignore
            this.element = null;
            return;
        }

        // Fix: If target is IMG, we must wrap it because we can't append children (lens) to IMG.
        if (el.tagName === 'IMG') {
            const wrapper = document.createElement('div');
            wrapper.style.position = 'relative';
            wrapper.style.display = 'inline-block'; // Shrink to fit image

            // Insert wrapper before img, then move img inside
            el.parentNode?.insertBefore(wrapper, el);
            wrapper.appendChild(el);

            // Update reference to the wrapper
            this.element = wrapper;
        } else {
            this.element = el;
            // Ensure the container is relative
            if (getComputedStyle(this.element).position === 'static') {
                this.element.style.position = 'relative';
            }
        }
    }

    public init() {
        if (!this.element) return;

        const onEnter = (e: MouseEvent) => this.startZoom(e);
        const onLeave = () => this.stopZoom();
        const onMove = (e: MouseEvent) => this.moveLens(e);

        this.element.addEventListener('mouseenter', onEnter);
        this.element.addEventListener('mouseleave', onLeave);
        this.element.addEventListener('mousemove', onMove);

        this.cleanupFns.push(() => {
            this.element.removeEventListener('mouseenter', onEnter);
            this.element.removeEventListener('mouseleave', onLeave);
            this.element.removeEventListener('mousemove', onMove);
            this.stopZoom();
        });
    }

    public cleanup() {
        this.cleanupFns.forEach(fn => fn());
        this.cleanupFns = [];
    }

    private startZoom(e: MouseEvent) {
        if (this.isZooming) return;
        this.isZooming = true;

        // Create lens
        this.lens = document.createElement('div');
        this.lens.style.position = 'absolute';
        this.lens.style.border = `1px solid ${this.options.borderColor}`;
        this.lens.style.borderRadius = '50%';
        this.lens.style.width = `${this.options.lensSize}px`;
        this.lens.style.height = `${this.options.lensSize}px`;
        this.lens.style.background = this.options.lensColor || '';
        this.lens.style.cursor = 'none';
        this.lens.style.pointerEvents = 'none'; // Let events pass through to image
        this.lens.style.boxShadow = '0 0 10px rgba(0,0,0,0.2)';
        this.lens.style.zIndex = '1000';

        // Setup zoomed background
        const img = this.element.tagName === 'IMG'
            ? this.element as HTMLImageElement
            : this.element.querySelector('img');

        if (img) {
            this.lens.style.backgroundImage = `url('${img.src}')`;
            this.lens.style.backgroundRepeat = 'no-repeat';
            // Determine size based on zoom level
            // We need to wait for image to be loaded really, but assuming it is
            const rect = this.element.getBoundingClientRect();
            this.lens.style.backgroundSize = `${rect.width * (this.options.zoom || 2)}px ${rect.height * (this.options.zoom || 2)}px`;
        }

        this.element.appendChild(this.lens);
        this.moveLens(e);
    }

    private stopZoom() {
        this.isZooming = false;
        if (this.lens) {
            this.lens.remove();
            this.lens = null;
        }
    }

    private moveLens(e: MouseEvent) {
        if (!this.lens || !this.isZooming) return;

        const rect = this.element.getBoundingClientRect();

        // Calculate interaction position relative to image
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        // Prevent lens from going out of bounds (optional, but good for square lens)
        // For circular lens, we usually center it on cursor

        // Lens position (centered on cursor)
        const lensRadius = (this.options.lensSize || 100) / 2;
        this.lens.style.left = `${x - lensRadius}px`;
        this.lens.style.top = `${y - lensRadius}px`;

        // Background position calculation
        // If zoom is 2x, and cursor is at 10px, bg should be shifted -20px + lensOffset
        // Formula: -(x * zoom - lensRadius)

        const zoom = this.options.zoom || 2;
        const bgX = -(x * zoom - lensRadius);
        const bgY = -(y * zoom - lensRadius);

        this.lens.style.backgroundPosition = `${bgX}px ${bgY}px`;
    }
}
