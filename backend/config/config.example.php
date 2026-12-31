<?php
declare(strict_types=1);

final class Config
{
    public static function DB_HOST(): string
    {
        return self::value('DB_HOST', '127.0.0.1', true);
    }

    public static function DB_PORT(): int
    {
        return (int) self::value('DB_PORT', '3306');
    }

    public static function DB_NAME(): string
    {
        return self::value('DB_NAME', 'online_bookstore', true);
    }

    public static function DB_USER(): string
    {
        return self::value('DB_USER', 'root', true);
    }

    public static function DB_PASSWORD(): string
    {
        return self::value('DB_PASSWORD', '', true);
    }

    public static function DB_SSL_CA(): string
    {
        return self::value('DB_SSL_CA', '');
    }

    public static function OPEN_LIBRARY_SEARCH_URL(): string
    {
        return self::value('OPEN_LIBRARY_SEARCH_URL', 'https://openlibrary.org/search.json');
    }

    public static function EXTERNAL_API_TIMEOUT(): int
    {
        return (int) self::value('EXTERNAL_API_TIMEOUT', '5');
    }

    public static function JWT_SECRET(): string
    {
        return self::value('JWT_SECRET', 'replace-this-with-a-random-secret-at-least-32-characters', true);
    }

    public static function JWT_EXPIRATION(): int
    {
        return (int) self::value('JWT_EXPIRATION', '3600');
    }

    private static function value(string $name, string $fallback, bool $requiredInProduction = false): string
    {
        $value = getenv($name);
        if ($value !== false && $value !== '') {
            return $value;
        }

        if ($requiredInProduction && getenv('APP_ENV') === 'production') {
            throw new RuntimeException("Environment variable '$name' is required in production.");
        }

        return $fallback;
    }
}
