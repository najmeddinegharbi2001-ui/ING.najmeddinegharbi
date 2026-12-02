(() => {
    const button = document.querySelector('[data-specular-button]');
    if (!button) return;

    const styles = getComputedStyle(button);
    const proximity = parseFloat(styles.getPropertyValue('--sb-proximity')) || 250;
    const idleIntensity = parseFloat(styles.getPropertyValue('--sb-idle-intensity')) || 0;
    const maxIntensity = parseFloat(styles.getPropertyValue('--sb-intensity')) || 1;
    const radius = parseFloat(styles.getPropertyValue('--sb-radius')) || 18;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pointerX = -Infinity;
    let pointerY = -Infinity;
    let frame = 0;

    const updateLight = () => {
        frame = 0;
        const bounds = button.getBoundingClientRect();
        const width = bounds.width;
        const height = bounds.height;
        const x = pointerX - bounds.left;
        const y = pointerY - bounds.top;
        const outsideX = Math.max(0, -x, x - width);
        const outsideY = Math.max(0, -y, y - height);
        const distance = Math.hypot(outsideX, outsideY);
        const proximityFactor = Math.max(0, Math.min(1, 1 - distance / proximity));
        const smoothFactor = proximityFactor * proximityFactor * (3 - 2 * proximityFactor);
        const intensity = idleIntensity + (maxIntensity - idleIntensity) * smoothFactor;

        let edgeX = Math.max(radius, Math.min(width - radius, x));
        let edgeY = Math.max(radius, Math.min(height - radius, y));
        if (distance === 0) {
            const edgeDistances = [
                { distance: y, x: edgeX, y: 0 },
                { distance: width - x, x: width, y: edgeY },
                { distance: height - y, x: edgeX, y: height },
                { distance: x, x: 0, y: edgeY }
            ];
            const nearestEdge = edgeDistances.reduce((nearest, edge) =>
                edge.distance < nearest.distance ? edge : nearest
            );
            edgeX = nearestEdge.x;
            edgeY = nearestEdge.y;
        }

        const angle = Math.atan2(edgeY - height / 2, edgeX - width / 2) * (180 / Math.PI) + 90;
        button.style.setProperty('--sb-angle', `${angle}deg`);
        button.style.setProperty('--sb-light-intensity', reducedMotion ? idleIntensity : intensity);
    };

    const scheduleUpdate = () => {
        if (!frame) frame = requestAnimationFrame(updateLight);
    };

    window.addEventListener('pointermove', event => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        scheduleUpdate();
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
        pointerX = -Infinity;
        pointerY = -Infinity;
        scheduleUpdate();
    }, { passive: true });

    window.addEventListener('resize', scheduleUpdate, { passive: true });
    scheduleUpdate();
})();
