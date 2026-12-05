<?php
declare(strict_types=1);

Flight::route('POST /auth/register', function (): void {
    Flight::json(Flight::auth_service()->register(RequestData::jsonBody()), 201);
});

Flight::route('POST /auth/login', function (): void {
    Flight::json(Flight::auth_service()->login(RequestData::jsonBody()));
});

Flight::route('GET /profile', function (): void {
    $user = Flight::get('auth_user');
    Flight::json(Flight::auth_service()->profile((int) $user['user_id']));
});

Flight::route('PUT /profile', function (): void {
    $user = Flight::get('auth_user');
    Flight::json(Flight::auth_service()->updateProfile((int) $user['user_id'], RequestData::jsonBody()));
});
