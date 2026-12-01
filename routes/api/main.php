<?php

Route::group(['prefix' => 'contact_form'], function () {

    Route::post('send','ContactFormController@send');  
    
});

Route::post('search','SearchController@search');

Route::group(['prefix' => 'registration', 'middleware' => 'guest'], function () {
    
    Route::post('actions','RegistrationController@actions');
    
});

Route::group(['prefix' => 'users', 'middleware' => 'auth'], function () {
    
    Route::post('actions','UsersController@actions');
    
});

Route::group(['prefix' => 'cookies'], function () {
    
    Route::post('actions','CookiesController@actions');
    
});