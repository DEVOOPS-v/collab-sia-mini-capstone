<?php

namespace App\Services;

use Google\Client;
use Google\Service\Sheets;
use Illuminate\Support\Facades\Storage;

class GoogleSheetsService
{
    protected $service;
    protected $spreadsheetId;

    public function __construct()
    {
        $path = config('services.google.sheets.credentials_path');
        if (!$path || !Storage::exists($path)) return;
        $client = new Client();
        $client->setAuthConfig(Storage::path($path));
        $client->setScopes([Sheets::SPREADSHEETS]);
        $this->service = new Sheets($client);
        $this->spreadsheetId = config('services.google.sheets.spreadsheet_id');
    }

    public function appendRow(array $values): void
    {
        if (!$this->service || !$this->spreadsheetId) return;
        $body = new Sheets\ValueRange(['values' => [$values]]);
        $this->service->spreadsheets_values->append(
            $this->spreadsheetId,
            'Sheet1!A:E',
            $body,
            ['valueInputOption' => 'USER_ENTERED']
        );
    }
}
