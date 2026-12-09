<?php
declare(strict_types=1);

require_once __DIR__ . '/BaseService.php';
require_once __DIR__ . '/../dao/UserDao.php';
require_once __DIR__ . '/../dao/OrderDao.php';
require_once __DIR__ . '/../utils/Validator.php';

final class UserService extends BaseService
{
    protected string $entityName = 'User';
    private OrderDao $orderDao;

    public function __construct(?UserDao $userDao = null, ?OrderDao $orderDao = null)
    {
        parent::__construct($userDao ?? new UserDao());
        $this->orderDao = $orderDao ?? new OrderDao();
    }

    public function create(array $data): array
    {
        $data = $this->normalize($data);
        if (!isset($data['password']) || !is_string($data['password']) || strlen($data['password']) < 8 || strlen($data['password']) > 72) {
            throw new ValidationException('Password must contain between 8 and 72 characters.');
        }
        $data['password_hash'] = password_hash($data['password'], PASSWORD_DEFAULT);
        unset($data['password']);
        $this->validate($data);
        return $this->publicUser($this->dao->create($data));
    }

    public function update(int $id, array $data): array
    {
        $data = $this->normalize($data);
        if (isset($data['password'])) {
            if (!is_string($data['password']) || strlen($data['password']) < 8 || strlen($data['password']) > 72) {
                throw new ValidationException('Password must contain between 8 and 72 characters.');
            }
            $data['password_hash'] = password_hash($data['password'], PASSWORD_DEFAULT);
            unset($data['password']);
        }
        $this->getById($id);
        $this->validate($data, $id);
        $this->dao->update($id, $data);
        return $this->getById($id);
    }

    public function getAll(): array
    {
        return array_map(fn (array $user): array => $this->publicUser($user), $this->dao->getAll());
    }

    public function getById(int $id): array
    {
        return $this->publicUser(parent::getById($id));
    }

    public function delete(int $id): void
    {
        $this->getById($id);
        if ($this->orderDao->countByUser($id) > 0) {
            throw new ValidationException('This user has orders and cannot be deleted.');
        }

        $this->dao->delete($id);
    }

    protected function validate(array $data, ?int $id = null): void
    {
        if (array_diff(array_keys($data), ['full_name', 'email', 'role', 'password_hash']) !== []) {
            throw new ValidationException('The user contains a field that cannot be changed.');
        }

        if ($id === null) {
            Validator::required($data, ['full_name', 'email', 'password_hash', 'role']);
        } elseif ($data === []) {
            throw new ValidationException('At least one user field must be provided.');
        }
        if (isset($data['full_name'])) Validator::text($data['full_name'], 'full_name', 1, 120);
        $email = isset($data['email']) ? Validator::email($data['email']) : null;
        if ($email !== null) Validator::length($email, 'email', 1, 255);
        if (isset($data['role'])) Validator::oneOf($data['role'], 'role', ['customer', 'admin']);

        $existing = $email === null ? null : $this->dao->getByEmail($email);
        if ($existing !== null && (int) $existing['user_id'] !== $id) {
            throw new ValidationException('A user with this email address already exists.');
        }
    }

    private function normalize(array $data): array
    {
        if (isset($data['full_name']) && is_string($data['full_name'])) {
            $data['full_name'] = trim($data['full_name']);
        }
        if (isset($data['email']) && is_string($data['email'])) {
            $data['email'] = strtolower(trim($data['email']));
        }
        if (isset($data['role'])) $data['role'] = trim((string) $data['role']);
        return $data;
    }

    private function publicUser(array $user): array
    {
        unset($user['password_hash']);
        return $user;
    }
}
