<?php
declare(strict_types=1);

require_once __DIR__ . '/../utils/exceptions.php';
require_once __DIR__ . '/Logger.php';

final class ErrorMiddleware
{
    public static function register(): void
    {
        Flight::map('error', static function (Throwable $exception): void {
            if ($exception instanceof HttpException) {
                $status = $exception->getStatusCode();
                $message = $exception->getMessage();
                if ($status >= 500) {
                    Logger::error($exception->getMessage(), ['exception' => (string) $exception]);
                }
            } else {
                $status = 500;
                $message = 'Something went wrong on the server. Please try again later.';
                Logger::error($exception->getMessage(), ['exception' => (string) $exception]);
            }
            Flight::response()->clearBody()->status($status)->header('Content-Type', 'application/json')
                ->write(json_encode(['status' => $status, 'error' => $message], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE))
                ->send();
        });

        Flight::map('notFound', static function (): void {
            $request = Flight::request();
            $message = 'Endpoint ' . $request->method . ' ' . strtok((string) $request->url, '?') . ' does not exist.';
            Flight::response()->clearBody()->status(404)->header('Content-Type', 'application/json')
                ->write(json_encode(['status' => 404, 'error' => $message], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE))
                ->send();
        });
    }
}
