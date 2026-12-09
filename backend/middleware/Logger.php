<?php
declare(strict_types=1);

final class Logger
{
    public static function info(string $message, array $context = []): void
    {
        self::write('info.log', $message, $context);
    }

    public static function error(string $message, array $context = []): void
    {
        self::write('error.log', $message, $context);
    }

    private static function write(string $file, string $message, array $context): void
    {
        try {
            $directory = __DIR__ . '/../logs';
            if (!is_dir($directory) && !mkdir($directory, 0775, true) && !is_dir($directory)) {
                return;
            }
            $entry = json_encode([
                'time' => date(DATE_ATOM),
                'message' => $message,
                'context' => $context,
            ], JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
            if ($entry !== false) {
                file_put_contents($directory . '/' . $file, $entry . PHP_EOL, FILE_APPEND | LOCK_EX);
            }
        } catch (Throwable) {
            return;
        }
    }
}
