<?php
declare(strict_types=1);

require_once __DIR__ . '/load-config.php';

final class Database
{
    private static ?PDO $connection = null;

    public static function connection(): PDO
    {
        if (self::$connection === null) {
            $dsn = sprintf(
                'mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
                Config::DB_HOST(),
                Config::DB_PORT(),
                Config::DB_NAME()
            );

            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ];

            $sslCa = method_exists(Config::class, 'DB_SSL_CA') ? Config::DB_SSL_CA() : '';
            if ($sslCa !== '') {
                if (!is_file($sslCa)) {
                    throw new RuntimeException('The configured database CA certificate could not be found.');
                }

                $options[PDO::MYSQL_ATTR_SSL_CA] = $sslCa;
                $options[PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT] = true;
            }

            self::$connection = new PDO(
                $dsn,
                Config::DB_USER(),
                Config::DB_PASSWORD(),
                $options
            );
        }

        return self::$connection;
    }
}
