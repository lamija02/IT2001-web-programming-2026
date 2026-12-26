<?php
declare(strict_types=1);

require_once __DIR__ . '/../dao/UserDao.php';
require_once __DIR__ . '/../utils/Validator.php';
require_once __DIR__ . '/../utils/exceptions.php';
require_once __DIR__ . '/../config/load-config.php';
require_once __DIR__ . '/../middleware/Logger.php';
require_once __DIR__ . '/../vendor/autoload.php';

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

final class AuthService
{
    private UserDao $users;

    public function __construct(?UserDao $users = null)
    {
        $this->users = $users ?? new UserDao();
    }

    public function register(array $data): array
    {
        if (array_diff(array_keys($data), ['full_name', 'email', 'password']) !== []) {
            throw new ValidationException('Only full_name, email, and password can be provided.');
        }
        Validator::required($data, ['full_name', 'email', 'password']);
        $name = trim(Validator::text($data['full_name'], 'full_name', 1, 120));
        $email = strtolower(trim(Validator::email($data['email'])));
        Validator::length($email, 'email', 1, 255);
        $password = $data['password'];
        if (!is_string($password) || strlen($password) < 8 || strlen($password) > 72) {
            throw new ValidationException('Password must contain between 8 and 72 characters.');
        }
        if ($this->users->getByEmail($email) !== null) {
            throw new ValidationException('A user with this email address already exists.');
        }

        $user = $this->publicUser($this->users->createAccount($name, $email, password_hash($password, PASSWORD_DEFAULT), 'customer'));
        Logger::info('Customer registered', ['user_id' => (int) $user['user_id'], 'role' => $user['role']]);
        return $user;
    }

    public function login(array $data): array
    {
        Validator::required($data, ['email', 'password']);
        $email = strtolower(trim(Validator::email($data['email'])));
        Validator::length($email, 'email', 1, 255);
        if (!is_string($data['password']) || strlen($data['password']) > 72) {
            throw new ValidationException('Password must contain no more than 72 characters.');
        }
        $user = $this->users->getByEmail($email);
        if ($user === null || !password_verify((string) $data['password'], (string) $user['password_hash'])) {
            Logger::error('Login failed', ['email' => $email]);
            throw new UnauthorizedException('Email or password is incorrect.');
        }

        $now = time();
        $expires = $now + Config::JWT_EXPIRATION();
        $token = JWT::encode([
            'iat' => $now,
            'exp' => $expires,
            'user_id' => (int) $user['user_id'],
            'email' => $user['email'],
            'role' => $user['role'],
        ], Config::JWT_SECRET(), 'HS256');

        $publicUser = $this->publicUser($user);
        Logger::info('User logged in', ['user_id' => (int) $user['user_id'], 'role' => $user['role']]);
        return ['token' => $token, 'expires_at' => $expires, 'user' => $publicUser];
    }

    public function authenticate(string $token): array
    {
        try {
            $claims = JWT::decode($token, new Key(Config::JWT_SECRET(), 'HS256'));
            $user = $this->users->getById((int) $claims->user_id);
            if ($user === null || $user['role'] !== $claims->role) {
                throw new UnauthorizedException('Invalid or expired token.');
            }
            return $this->publicUser($user);
        } catch (UnauthorizedException $exception) {
            throw $exception;
        } catch (Throwable $exception) {
            throw new UnauthorizedException('Invalid or expired token.');
        }
    }

    public function profile(int $id): array
    {
        return $this->publicUser($this->users->getById($id) ?? throw new NotFoundException('User not found.'));
    }

    public function updateProfile(int $id, array $data): array
    {
        if (array_diff(array_keys($data), ['full_name', 'email']) !== []) {
            throw new ValidationException('Only full_name and email can be changed.');
        }
        Validator::required($data, ['full_name', 'email']);
        $name = Validator::text($data['full_name'], 'full_name', 1, 120);
        $email = strtolower(trim(Validator::email($data['email'])));
        Validator::length($email, 'email', 1, 255);
        $existing = $this->users->getByEmail($email);
        if ($existing !== null && (int) $existing['user_id'] !== $id) {
            throw new ValidationException('A user with this email address already exists.');
        }
        $this->users->update($id, ['full_name' => $name, 'email' => $email]);
        return $this->profile($id);
    }

    private function publicUser(array $user): array
    {
        unset($user['password_hash']);
        return $user;
    }
}
