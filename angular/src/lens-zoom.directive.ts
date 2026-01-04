import { Directive, ElementRef, Input, OnInit, OnDestroy, OnChanges, SimpleChanges } from '@angular/core';
import { LensZoom, LensZoomOptions } from '@jojovms/lens-zoom-core';

@Directive({
    selector: '[lensZoom]',
    standalone: true
})
export class LensZoomDirective implements OnInit, OnDestroy, OnChanges {
    @Input() zoom: number = 2;
    @Input() lensSize: number = 100;
    @Input() lensColor: string = 'rgba(255, 255, 255, 0.4)';
    @Input() borderColor: string = '#000';

    private instance: LensZoom | null = null;

    constructor(private el: ElementRef) { }

    ngOnInit() {
        this.initZoom();
    }

    ngOnChanges(changes: SimpleChanges) {
        // Re-initialize if inputs change
        if (changes['zoom'] || changes['lensSize'] || changes['lensColor'] || changes['borderColor']) {
            this.initZoom();
        }
    }

    private initZoom() {
        if (this.instance) {
            this.instance.cleanup();
        }

        this.instance = new LensZoom(this.el.nativeElement, {
            zoom: this.zoom,
            lensSize: this.lensSize,
            lensColor: this.lensColor,
            borderColor: this.borderColor
        });

        this.instance.init();
    }

    ngOnDestroy() {
        if (this.instance) {
            this.instance.cleanup();
        }
    }
}
