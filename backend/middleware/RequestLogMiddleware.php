<?php
declare(strict_types=1);

require_once __DIR__ . '/Logger.php';

final class RequestLogMiddleware
{
    public static function register(): void
    {
        Flight::before('start', static function (): void {
            $startedAt = microtime(true);
            register_shutdown_function(static function () use ($startedAt): void {
                $status = http_response_code() ?: 200;
                $user = Flight::get('auth_user');
                $details = [
                    'method' => $_SERVER['REQUEST_METHOD'] ?? 'GET',
                    'path' => parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH),
                    'status' => $status,
                    'user_id' => $user['user_id'] ?? null,
                    'role' => $user['role'] ?? null,
                    'duration_ms' => round((microtime(true) - $startedAt) * 1000, 2),
                ];
                Logger::info('HTTP request', $details);
                if ($status >= 400) {
                    Logger::error('HTTP request failed', $details);
                }
            });
        });
    }
}
