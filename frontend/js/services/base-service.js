(function () {
    window.BookstoreServices = window.BookstoreServices || {};
    window.BookstoreServices.resource = path => ({
        getAll: () => window.RestClient.get(path),
        getById: id => window.RestClient.get(`${path}/${encodeURIComponent(id)}`),
        create: data => window.RestClient.post(path, data),
        update: (id, data) => window.RestClient.put(`${path}/${encodeURIComponent(id)}`, data),
        remove: id => window.RestClient.delete(`${path}/${encodeURIComponent(id)}`)
    });
}());
