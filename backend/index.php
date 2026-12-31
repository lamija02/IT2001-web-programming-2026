<?php
declare(strict_types=1);

header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

$requestPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$requestedFile = __DIR__ . (is_string($requestPath) ? $requestPath : '/');
if (PHP_SAPI === 'cli-server' && $requestPath !== '/' && (is_file($requestedFile) || is_dir($requestedFile))) {
    return false;
}

if (!is_file(__DIR__ . '/config/config.php') && getenv('APP_ENV') !== 'production') {
    http_response_code(500);
    header('Content-Type: text/plain; charset=utf-8');
    exit('Missing backend/config/config.php. Copy config.example.php to config.php and set your database credentials.');
}

require __DIR__ . '/vendor/autoload.php';
require_once __DIR__ . '/config/load-config.php';
require_once __DIR__ . '/utils/exceptions.php';
require_once __DIR__ . '/utils/RequestData.php';
require_once __DIR__ . '/middleware/Logger.php';
require_once __DIR__ . '/middleware/AuthMiddleware.php';
require_once __DIR__ . '/middleware/RoleMiddleware.php';
require_once __DIR__ . '/middleware/ErrorMiddleware.php';
require_once __DIR__ . '/middleware/RequestLogMiddleware.php';
require_once __DIR__ . '/middleware/SecurityHeadersMiddleware.php';
require_once __DIR__ . '/services/AuthService.php';
require_once __DIR__ . '/services/CategoryService.php';
require_once __DIR__ . '/services/BookService.php';
require_once __DIR__ . '/services/UserService.php';
require_once __DIR__ . '/services/OrderService.php';
require_once __DIR__ . '/services/OrderItemService.php';
require_once __DIR__ . '/services/BookLookupService.php';
require_once __DIR__ . '/services/DashboardService.php';

Flight::register('category_service', 'CategoryService');
Flight::register('auth_service', 'AuthService');
Flight::register('book_service', 'BookService');
Flight::register('user_service', 'UserService');
Flight::register('order_service', 'OrderService');
Flight::register('order_item_service', 'OrderItemService');
Flight::register('book_lookup_service', 'BookLookupService');
Flight::register('dashboard_service', 'DashboardService');

ErrorMiddleware::register();
Flight::before('start', [SecurityHeadersMiddleware::class, 'handle']);
RequestLogMiddleware::register();
Flight::before('start', [AuthMiddleware::class, 'handle']);

Flight::route('GET /', function (): void {
    Flight::json([
        'app' => 'OnlineBookstore API',
        'message' => 'The backend is running.',
        'docs' => 'public/v1/docs/',
    ]);
});

require_once __DIR__ . '/routes/CategoryRoutes.php';
require_once __DIR__ . '/routes/AuthRoutes.php';
require_once __DIR__ . '/routes/BookRoutes.php';
require_once __DIR__ . '/routes/UserRoutes.php';
require_once __DIR__ . '/routes/OrderRoutes.php';
require_once __DIR__ . '/routes/OrderItemRoutes.php';
require_once __DIR__ . '/routes/BookLookupRoutes.php';
require_once __DIR__ . '/routes/DashboardRoutes.php';

Flight::start();
