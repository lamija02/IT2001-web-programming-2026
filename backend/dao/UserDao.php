<?php
declare(strict_types=1);

require_once __DIR__ . '/BaseDao.php';

final class UserDao extends BaseDao
{
    public function __construct()
    {
        parent::__construct('users', 'user_id', ['full_name', 'email', 'password_hash', 'role']);
    }

    public function getByEmail(string $email): ?array
    {
        $statement = $this->connection->prepare(
            'SELECT * FROM users WHERE email = :email LIMIT 1'
        );
        $statement->execute(['email' => $email]);
        $user = $statement->fetch();

        return $user === false ? null : $user;
    }

    public function createAccount(string $name, string $email, string $passwordHash, string $role): array
    {
        $statement = $this->connection->prepare(
            'INSERT INTO users (full_name, email, password_hash, role) VALUES (:full_name, :email, :password_hash, :role)'
        );
        $statement->execute([
            'full_name' => $name,
            'email' => $email,
            'password_hash' => $passwordHash,
            'role' => $role,
        ]);

        return $this->getById((int) $this->connection->lastInsertId());
    }
}
