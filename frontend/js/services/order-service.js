(function () {
    const service = window.BookstoreServices.resource('orders');
    service.getItems = id => window.RestClient.get(`orders/${encodeURIComponent(id)}/items`);
    service.addItem = (id, data) => window.RestClient.post(`orders/${encodeURIComponent(id)}/items`, data);
    window.BookstoreServices.OrderService = service;
}());
