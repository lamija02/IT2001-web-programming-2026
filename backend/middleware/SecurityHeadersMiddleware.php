<?php
declare(strict_types=1);

final class SecurityHeadersMiddleware
{
    public static function handle(): void
    {
        $response = Flight::response();
        $response->header('X-Content-Type-Options', 'nosniff');
        $response->header('X-Frame-Options', 'DENY');
        $response->header('Referrer-Policy', 'no-referrer');
        $response->header('Cache-Control', 'no-store');
    }
}
