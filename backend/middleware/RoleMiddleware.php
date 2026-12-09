<?php
declare(strict_types=1);

require_once __DIR__ . '/../utils/exceptions.php';

final class RoleMiddleware
{
    public function __construct(private readonly array $roles)
    {
    }

    public function before(array $params = []): void
    {
        self::requireRole($this->roles);
    }

    public static function requireRole(array $roles): void
    {
        $user = Flight::get('auth_user');
        if (!is_array($user) || !in_array($user['role'] ?? null, $roles, true)) {
            throw new ForbiddenException('You do not have permission to access this resource.');
        }
    }
}
