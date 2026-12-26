(function () {
    const basePath = window.location.pathname.replace(/frontend\/.*$/, '');
    const baseUrl = `${window.location.origin}${basePath}backend/`;

    async function request(path, options = {}) {
        const headers = { Accept: 'application/json', ...options.headers };
        if (options.body !== undefined) headers['Content-Type'] = 'application/json';

        const token = localStorage.getItem('onlineBookstoreToken');
        if (token) headers.Authorization = `Bearer ${token}`;

        const response = await fetch(`${baseUrl}${path}`, { ...options, headers });
        const data = response.status === 204 ? null : await response.json().catch(() => null);

        if (response.status === 401) {
            localStorage.removeItem('onlineBookstoreToken');
            localStorage.removeItem('onlineBookstoreUser');
            const route = window.location.hash.slice(1).split(/[/?]/)[0];
            if (!['login', 'register'].includes(route)) window.location.hash = '#login';
        }

        if (!response.ok) {
            const error = new Error(data?.error || 'The request could not be completed.');
            error.status = response.status;
            throw error;
        }

        return data;
    }

    window.RestClient = {
        get: path => request(path),
        post: (path, data) => request(path, { method: 'POST', body: JSON.stringify(data) }),
        put: (path, data) => request(path, { method: 'PUT', body: JSON.stringify(data) }),
        delete: path => request(path, { method: 'DELETE' })
    };
}());
