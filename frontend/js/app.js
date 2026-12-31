(function () {
    const app = document.querySelector('#app');
    const views = {
        home: 'home.html',
        catalog: 'catalog.html',
        categories: 'categories.html',
        book: 'book.html',
        cart: 'cart.html',
        login: 'login.html',
        register: 'register.html',
        orders: 'orders.html',
        profile: 'profile.html',
        admin: 'admin.html'
    };
    const viewCache = new Map();
    const viewControllers = {
        home: view => StorefrontController.initialize(view),
        catalog: view => StorefrontController.initialize(view),
        categories: view => StorefrontController.initialize(view),
        book: view => StorefrontController.initialize(view),
        cart: view => StorefrontController.initialize(view),
        login: view => StorefrontController.initialize(view),
        register: view => StorefrontController.initialize(view),
        orders: view => StorefrontController.initialize(view),
        profile: view => StorefrontController.initialize(view),
        admin: view => StorefrontController.initialize(view)
    };

    function routeName() {
        const name = window.location.hash.slice(1).split(/[/?]/)[0];
        return views[name] ? name : 'home';
    }

    function loadView(file) {
        if (!viewCache.has(file)) {
            const version = new URLSearchParams(window.location.search).get('v') || 'milestone5';
            viewCache.set(file, fetch(`views/${file}?v=${encodeURIComponent(version)}`).then(response => {
                if (!response.ok) throw new Error('Page could not be loaded.');
                return response.text();
            }));
        }
        return viewCache.get(file).catch(error => {
            viewCache.delete(file);
            throw error;
        });
    }

    async function render() {
        const view = routeName();
        app.innerHTML = '<div class="loading-state">Loading…</div>';
        try {
            await RequestState.run(async () => {
                app.innerHTML = await loadView(views[view]);
                await viewControllers[view](view);
            });
            app.focus({ preventScroll: true });
        } catch (error) {
            const message = String(error.message || 'Please try again.').replace(/[&<>"']/g, character => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            }[character]));
            app.innerHTML = `<div class="error-state"><h1>Something went wrong</h1><p>${message}</p><button class="button button-outline" type="button" data-retry-view>Try again</button></div>`;
        }
    }

    window.addEventListener('hashchange', render);
    window.addEventListener('bookstore:retry', render);
    window.AppRouter = { render };
    render();
}());
