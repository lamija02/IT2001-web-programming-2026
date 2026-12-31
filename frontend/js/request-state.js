(function () {
    let activeRequests = 0;
    let overlay;
    let blockedByPlugin = false;

    function block() {
        activeRequests += 1;
        if (activeRequests > 1) return;
        if (window.jQuery?.blockUI) {
            blockedByPlugin = true;
            window.jQuery.blockUI({
                message: '<div class="request-loading"><span class="request-spinner" aria-hidden="true"></span><span>Working…</span></div>',
                css: { border: '0', padding: '0', background: 'transparent', color: '#fff' },
                overlayCSS: { backgroundColor: '#12251f', opacity: 0.42, cursor: 'progress' }
            });
        } else {
            overlay = document.createElement('div');
            overlay.className = 'request-overlay';
            overlay.setAttribute('role', 'status');
            overlay.setAttribute('aria-live', 'polite');
            overlay.innerHTML = '<span class="request-spinner" aria-hidden="true"></span><span>Working…</span>';
            document.body.append(overlay);
        }
        document.body.setAttribute('aria-busy', 'true');
        const app = document.querySelector('#app');
        if (app) app.inert = true;
    }

    function unblock() {
        activeRequests = Math.max(0, activeRequests - 1);
        if (activeRequests !== 0) return;
        if (blockedByPlugin) window.jQuery?.unblockUI();
        else overlay?.remove();
        overlay = null;
        blockedByPlugin = false;
        document.body.removeAttribute('aria-busy');
        const app = document.querySelector('#app');
        if (app) app.inert = false;
    }

    async function run(action) {
        block();
        try {
            return await action();
        } finally {
            unblock();
        }
    }

    window.RequestState = { block, unblock, run };
}());
