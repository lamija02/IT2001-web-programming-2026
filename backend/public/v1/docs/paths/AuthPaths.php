<?php
declare(strict_types=1);

use OpenApi\Attributes as OA;

#[OA\Post(path: '/auth/register', tags: ['Authentication'], security: [],
    requestBody: new OA\RequestBody(required: true, content: new OA\JsonContent(
        required: ['full_name', 'email', 'password'],
        properties: [
            new OA\Property(property: 'full_name', type: 'string', example: 'Demo Reader'),
            new OA\Property(property: 'email', type: 'string', format: 'email', example: 'reader@example.com'),
            new OA\Property(property: 'password', type: 'string', format: 'password', minLength: 8),
        ]
    )),
    responses: [
        new OA\Response(response: 201, description: 'Account created'),
        new OA\Response(response: 400, description: 'Invalid registration details', content: new OA\JsonContent(ref: '#/components/schemas/Error')),
    ]
)]
#[OA\Post(path: '/auth/login', tags: ['Authentication'], security: [],
    requestBody: new OA\RequestBody(required: true, content: new OA\JsonContent(
        required: ['email', 'password'],
        properties: [
            new OA\Property(property: 'email', type: 'string', format: 'email', example: 'reader@example.com'),
            new OA\Property(property: 'password', type: 'string', format: 'password'),
        ]
    )),
    responses: [
        new OA\Response(response: 200, description: 'JWT token and public account details'),
        new OA\Response(response: 401, description: 'Email or password is incorrect', content: new OA\JsonContent(ref: '#/components/schemas/Error')),
    ]
)]
#[OA\Get(path: '/profile', tags: ['Authentication'], security: [['bearerAuth' => []]], responses: [
    new OA\Response(response: 200, description: 'Current account'),
    new OA\Response(response: 401, description: 'Authentication required', content: new OA\JsonContent(ref: '#/components/schemas/Error')),
])]
#[OA\Put(path: '/profile', tags: ['Authentication'], security: [['bearerAuth' => []]],
    requestBody: new OA\RequestBody(required: true, content: new OA\JsonContent(ref: '#/components/schemas/ProfileInput')),
    responses: [
        new OA\Response(response: 200, description: 'Updated account'),
        new OA\Response(response: 401, description: 'Authentication required', content: new OA\JsonContent(ref: '#/components/schemas/Error')),
    ]
)]
class AuthPaths
{
}
