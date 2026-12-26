(function () {
    const resources = {
        books: window.BookstoreServices.BookService,
        categories: window.BookstoreServices.CategoryService,
        users: window.BookstoreServices.UserService,
        orders: window.BookstoreServices.OrderService,
        'order-items': window.BookstoreServices.OrderItemService
    };

    function serviceFor(path) {
        const service = resources[path];
        if (!service) throw new Error('This administrator section is unavailable.');
        return service;
    }

    window.BookstoreServices.AdminService = {
        list: path => serviceFor(path).getAll(),
        save: (path, id, data) => id ? serviceFor(path).update(id, data) : serviceFor(path).create(data),
        remove: (path, id) => serviceFor(path).remove(id)
    };
}());
