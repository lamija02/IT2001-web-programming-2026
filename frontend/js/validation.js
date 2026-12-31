(function ($) {
    $.validator.setDefaults({
        errorElement: 'div',
        errorClass: 'invalid-feedback',
        highlight(element) { $(element).addClass('is-invalid'); },
        unhighlight(element) { $(element).removeClass('is-invalid'); }
    });

    $.validator.addMethod('byteRange', function (value, element, range) {
        if (this.optional(element)) return true;
        const length = new TextEncoder().encode(value).length;
        return length >= range[0] && length <= range[1];
    }, 'The value must contain the allowed number of bytes.');

    $.validator.addMethod('maxBytes', function (value, element, maximum) {
        return this.optional(element) || new TextEncoder().encode(value).length <= maximum;
    }, 'The value is too long.');

    $.validator.addMethod('trimmedLength', function (value, element, range) {
        if (this.optional(element)) return true;
        const length = Array.from(value.trim()).length;
        return length >= range[0] && length <= range[1];
    }, 'The value has an invalid length.');

    $.validator.addMethod('positiveInteger', function (value, element) {
        if (this.optional(element)) return true;
        const number = Number(value);
        return /^\d+$/.test(value) && Number.isSafeInteger(number) && number > 0;
    }, 'Enter a positive whole number.');

    $.validator.addMethod('decimalPlaces', function (value, element, maximum) {
        if (this.optional(element)) return true;
        const number = Number(value);
        return Number.isFinite(number) && Number(number.toFixed(maximum)) === number;
    }, 'Use no more than two decimal places.');

    $.validator.addMethod('oneOf', function (value, element, allowed) {
        return this.optional(element) || allowed.includes(value);
    }, 'Choose one of the available values.');

    $.validator.addMethod('orderItemsJson', function (value, element) {
        if (this.optional(element)) return true;
        let items;
        try { items = JSON.parse(value); } catch { return false; }
        if (!Array.isArray(items) || items.length === 0) return false;

        const bookIds = [];
        const bookValues = value.match(/"book_id"\s*:\s*\d+(?=\s*[,}])/g) || [];
        const quantityValues = value.match(/"quantity"\s*:\s*\d+(?=\s*[,}])/g) || [];
        if (bookValues.length !== items.length || quantityValues.length !== items.length) return false;
        for (const item of items) {
            if (!item || Object.keys(item).some(key => !['book_id', 'quantity'].includes(key))) return false;
            for (const key of ['book_id', 'quantity']) {
                if (!Number.isSafeInteger(Number(item[key])) || Number(item[key]) < 1) return false;
            }
            bookIds.push(Number(item.book_id));
        }
        return new Set(bookIds).size === bookIds.length;
    }, 'Enter a non-empty JSON array with distinct books and positive whole-number IDs and quantities.');

    const Validation = {
        RULES: {
            login: {
                email: { required: true, normalizer: value => value.trim(), email: true, trimmedLength: [1, 255] },
                password: { required: true, maxBytes: 72 }
            },
            register: {
                full_name: { required: true, trimmedLength: [1, 120] },
                email: { required: true, normalizer: value => value.trim(), email: true, trimmedLength: [1, 255] },
                password: { required: true, byteRange: [8, 72] }
            },
            profile: {
                full_name: { required: true, trimmedLength: [1, 120] },
                email: { required: true, normalizer: value => value.trim(), email: true, trimmedLength: [1, 255] }
            },
            externalSearch: { search: { required: true, normalizer: value => value.trim(), trimmedLength: [2, 120] } },
            admin: {
                Books: {
                    title: { required: true, trimmedLength: [1, 180] },
                    author: { required: true, trimmedLength: [1, 120] },
                    price: { required: true, number: true, range: [0, 99999999.99], decimalPlaces: 2 },
                    rating: { number: true, range: [0, 5], decimalPlaces: 2 },
                    category_id: { required: true, positiveInteger: true }
                },
                Categories: {
                    name: { required: true, trimmedLength: [2, 80] },
                    description: { trimmedLength: [0, 255] }
                },
                Users: {
                    full_name: { required: true, trimmedLength: [1, 120] },
                    email: { required: true, normalizer: value => value.trim(), email: true, trimmedLength: [1, 255] },
                    password: {
                        required: function (element) { return !element.form.elements.record_id.value; },
                        byteRange: [8, 72]
                    },
                    role: { required: true, oneOf: ['customer', 'admin'] }
                },
                Orders: {
                    user_id: { required: true, positiveInteger: true },
                    status: { oneOf: ['pending', 'completed', 'cancelled'] },
                    items: {
                        required: function (element) { return !element.form.elements.record_id.value; },
                        orderItemsJson: true
                    }
                },
                'Order items': {
                    order_id: { required: true, positiveInteger: true },
                    book_id: { required: true, positiveInteger: true },
                    quantity: { required: true, positiveInteger: true }
                }
            }
        },

        attach(form, rules) {
            const element = $(form);
            if (!element.length || element.data('validator')) return;
            element.validate({
                rules,
                submitHandler(validForm) {
                    const values = Object.fromEntries(new FormData(validForm));
                    Object.keys(values).forEach(key => {
                        if (key !== 'password' && typeof values[key] === 'string') values[key] = values[key].trim();
                    });
                    validForm.dispatchEvent(new CustomEvent('bookstore:valid-submit', {
                        bubbles: true,
                        detail: values
                    }));
                    return false;
                }
            });
            element.on('reset', function () {
                window.setTimeout(() => element.validate().resetForm(), 0);
            });
        }
    };

    window.Validation = Validation;
}(window.jQuery));
