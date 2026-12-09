<?php
declare(strict_types=1);

Flight::route('GET /orders', function (): void {
    $user = Flight::get('auth_user');
    Flight::json($user['role'] === 'admin'
        ? Flight::order_service()->getAll()
        : Flight::order_service()->getAllForUser((int) $user['user_id']));
});

Flight::route('GET /orders/@id:[0-9]+/items', function (string $id): void {
    $user = Flight::get('auth_user');
    $order = $user['role'] === 'admin'
        ? Flight::order_service()->getById((int) $id)
        : Flight::order_service()->getByIdForUser((int) $id, (int) $user['user_id']);
    Flight::json($order['items']);
});

Flight::route('POST /orders/@id:[0-9]+/items', function (string $id): void {
    Flight::json(
        Flight::order_item_service()->createForOrder((int) $id, RequestData::jsonBody()),
        201
    );
})->addMiddleware(new RoleMiddleware(['admin']));

Flight::route('GET /orders/@id:[0-9]+', function (string $id): void {
    $user = Flight::get('auth_user');
    Flight::json($user['role'] === 'admin'
        ? Flight::order_service()->getById((int) $id)
        : Flight::order_service()->getByIdForUser((int) $id, (int) $user['user_id']));
});

Flight::route('POST /orders', function (): void {
    $user = Flight::get('auth_user');
    $data = RequestData::jsonBody();
    Flight::json($user['role'] === 'admin'
        ? Flight::order_service()->create($data)
        : Flight::order_service()->createForUser((int) $user['user_id'], $data), 201);
});

Flight::route('PUT /orders/@id:[0-9]+', function (string $id): void {
    Flight::json(Flight::order_service()->update((int) $id, RequestData::jsonBody()));
})->addMiddleware(new RoleMiddleware(['admin']));

Flight::route('DELETE /orders/@id:[0-9]+', function (string $id): void {
    Flight::order_service()->delete((int) $id);
    Flight::json(['message' => 'Order deleted.']);
})->addMiddleware(new RoleMiddleware(['admin']));
