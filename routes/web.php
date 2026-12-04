<?php

use App\Http\Controllers\Pages\ContactController;
use App\Http\Controllers\Pages\PageController;
use App\Http\Controllers\Pages\TestPageController;
use Illuminate\Support\Facades\Route;

Route::middleware(['web'])->group(function () {
    Route::get('/', [PageController::class, 'home'])->name('home');
    Route::get('/privacy-policy', [PageController::class, 'privacyPolicy'])->name('privacy-policy');
    Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:6,1')->name('contact.store');
});

// Route::group(['prefix' => 'test-page'], function () {
//     Route::get('/', [TestPageController::class, 'index'])->name('test-page.index');
//     Route::get('/editor', [TestPageController::class, 'editor'])->name('test-page.editor');
// });

// Starter-kit auth pages (login, register, password reset) are not used: their Livewire components do not exist.
// The admin panel has its own sign-in. routes/auth.php is kept for reference.
// require __DIR__.'/auth.php';
