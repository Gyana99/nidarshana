<?php


/** @var \Laravel\Lumen\Routing\Router $router */

/*
|--------------------------------------------------------------------------
| Application Routes
|--------------------------------------------------------------------------
|
| Here is where you can register all of the routes for an application.
| It is a breeze. Simply tell Lumen the URIs it should respond to
| and give it the Closure to call when that URI is requested.
|
*/



$router->get('/', function () use ($router) {
    return $router->app->version();
});

// Server log viewer: admins only (send "Authorization: Bearer <token>" from POST /admin/login).
$router->get('/logs', ['middleware' => 'admin.auth', 'uses' => 'LogController@index']);










$router->group(['middleware' => 'decrypt'], function () use ($router) {
    $router->post('/contact-us', 'ContactUsController@submit');
});

/*
|--------------------------------------------------------------------------
| Admin panel API  (served under /api/ in production → /api/admin/...)
|--------------------------------------------------------------------------
*/
$router->group(['prefix' => 'admin', 'namespace' => 'Admin'], function () use ($router) {
    $router->post('login', 'AuthController@login');

    $router->group(['middleware' => 'admin.auth'], function () use ($router) {
        $router->post('logout', 'AuthController@logout');
        $router->get('profile', 'AuthController@profile');
        $router->get('contacts', 'ContactController@index');
        $router->get('contacts/{id:[0-9]+}', 'ContactController@show');
    });
});
