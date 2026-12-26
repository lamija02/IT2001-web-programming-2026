<?php
declare(strict_types=1);

$localConfig = __DIR__ . '/config.php';
$exampleConfig = __DIR__ . '/config.example.php';

if (is_file($localConfig)) {
    require_once $localConfig;
} elseif (getenv('APP_ENV') === 'production' && is_file($exampleConfig)) {
    require_once $exampleConfig;
} else {
    throw new RuntimeException('Database configuration is missing. Copy config.example.php to config.php.');
}
