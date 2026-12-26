(function () {
    window.BookstoreServices.ExternalBookService = {
        search: query => window.RestClient.get(`external/books?q=${encodeURIComponent(query)}`)
    };
}());
