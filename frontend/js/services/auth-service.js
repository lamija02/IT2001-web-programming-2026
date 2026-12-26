(function () {
    const services = window.BookstoreServices;
    services.AuthService = {
        register: data => window.RestClient.post('auth/register', data),
        login: data => window.RestClient.post('auth/login', data),
        getProfile: () => window.RestClient.get('profile'),
        updateProfile: data => window.RestClient.put('profile', data)
    };
}());
