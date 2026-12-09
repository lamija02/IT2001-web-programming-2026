<?php
declare(strict_types=1);

require_once __DIR__ . '/../utils/exceptions.php';

final class AuthMiddleware
{
    public static function handle(): void
    {
        $method = strtoupper((string) Flight::request()->method);
        $path = parse_url((string) ($_SERVER['REQUEST_URI'] ?? '/'), PHP_URL_PATH) ?: '/';
        $basePath = rtrim(str_replace('\\', '/', dirname((string) ($_SERVER['SCRIPT_NAME'] ?? '/'))), '/');
        if ($basePath !== '' && $basePath !== '.' && str_starts_with($path, $basePath . '/')) {
            $path = substr($path, strlen($basePath));
        }
        $isPublic = $path === '/'
            || in_array($path, ['/auth/login', '/auth/register'], true)
            || (in_array($method, ['GET', 'HEAD'], true)
                && (preg_match('#^/(books|categories)(/\d+)?$#', $path) === 1 || $path === '/external/books'));
        if ($isPublic) {
            return;
        }

        $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
        if (!preg_match('/^Bearer\s+(.+)$/i', $header, $matches)) {
            throw new UnauthorizedException('A valid bearer token is required.');
        }
        $user = Flight::auth_service()->authenticate(trim($matches[1]));
        Flight::set('auth_user', $user);
    }
}
