(function () {
    window.BookstoreServices.CartService = {
        getItems() {
            try {
                const items = JSON.parse(localStorage.getItem('onlineBookstoreCart') || '[]');
                if (!Array.isArray(items)) return [];
                return items.filter(item => item && Number.isSafeInteger(Number(item.book_id)) && Number(item.book_id) > 0 && Number.isSafeInteger(Number(item.quantity)) && Number(item.quantity) > 0)
                    .map(item => ({ book_id: Number(item.book_id), quantity: Number(item.quantity) }));
            } catch {
                return [];
            }
        },
        save(items) {
            localStorage.setItem('onlineBookstoreCart', JSON.stringify(items));
        }
    };
}());
