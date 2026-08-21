(function () {
    const canvas = document.createElement('canvas');

    canvas.id = 'clickSparkCanvas';

    Object.assign(canvas.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: '9999'
    });

    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;

    const sparks = [];

    // =========================
    // CONFIGURACIÓN
    // =========================

    const config = {
        sparkColor: '#ffffff',
        sparkSize: 10,
        sparkRadius: 18,
        sparkCount: 8,
        duration: 400,
        easing: 'ease-out',
        extraScale: 1
    };

    // =========================
    // RESIZE
    // =========================

    function resizeCanvas() {
        const dpr = window.devicePixelRatio || 1;

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener('resize', resizeCanvas);

    resizeCanvas();

    // =========================
    // EASING
    // =========================

    function ease(t) {
        switch (config.easing) {

            case 'linear':
                return t;

            case 'ease-in':
                return t * t;

            case 'ease-in-out':
                return t < 0.5
                    ? 2 * t * t
                    : -1 + (4 - 2 * t) * t;

            default:
                return t * (2 - t);
        }
    }

    // =========================
    // CLICK
    // =========================

    document.addEventListener('click', function (e) {

        const now = performance.now();

        for (let i = 0; i < config.sparkCount; i++) {

            sparks.push({
                x: e.clientX,
                y: e.clientY,

                angle: (Math.PI * 2 * i) / config.sparkCount,

                startTime: now
            });
        }

    });

    // =========================
    // ANIMACIÓN
    // =========================

    function animate(timestamp) {

        ctx.clearRect(0, 0, width, height);

        for (let i = sparks.length - 1; i >= 0; i--) {

            const spark = sparks[i];

            const elapsed = timestamp - spark.startTime;

            if (elapsed >= config.duration) {
                sparks.splice(i, 1);
                continue;
            }

            const progress = elapsed / config.duration;
            const eased = ease(progress);

            const distance =
                eased *
                config.sparkRadius *
                config.extraScale;

            const lineLength =
                config.sparkSize *
                (1 - eased);

            const x1 =
                spark.x +
                distance *
                Math.cos(spark.angle);

            const y1 =
                spark.y +
                distance *
                Math.sin(spark.angle);

            const x2 =
                spark.x +
                (distance + lineLength) *
                Math.cos(spark.angle);

            const y2 =
                spark.y +
                (distance + lineLength) *
                Math.sin(spark.angle);

            ctx.strokeStyle = config.sparkColor;
            ctx.lineWidth = 2;

            ctx.beginPath();

            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);

            ctx.stroke();
        }

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);

})();