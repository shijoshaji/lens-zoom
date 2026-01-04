import { useRef, useEffect, HTMLAttributes } from 'react';
import { LensZoom as CoreLensZoom, LensZoomOptions } from '@jojovms/lens-zoom-core';

export interface LensZoomProps extends LensZoomOptions, HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
}

export const LensZoom = ({
    children,
    zoom,
    lensSize,
    lensColor,
    borderColor,
    ...props
}: LensZoomProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const zoomInstance = useRef<CoreLensZoom | null>(null);

    useEffect(() => {
        if (containerRef.current) {
            zoomInstance.current = new CoreLensZoom(containerRef.current, {
                zoom,
                lensSize,
                lensColor,
                borderColor
            });
            zoomInstance.current.init();
        }

        return () => {
            if (zoomInstance.current) {
                zoomInstance.current.cleanup();
            }
        };
    }, [zoom, lensSize, lensColor, borderColor]);

    return (
        <div ref={containerRef} style={{ display: 'inline-block', position: 'relative' }} {...props}>
            {children}
        </div>
    );
};
