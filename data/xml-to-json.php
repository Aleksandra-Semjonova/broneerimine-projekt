<?php
/**
 * XML to JSON conversion using PHP
 * Ülesanne 1: XML jada põhjal JSON faili ja PHP abil lisada JSON faili
 */

// Load XML file
$xmlFile = 'teenused.xml';
$xml = simplexml_load_file($xmlFile) or die("Error: Cannot load XML file");

// Convert XML to JSON
$json = json_encode($xml, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);

// Save to JSON file
$jsonFile = 'teenused.json';
file_put_contents($jsonFile, $json);

echo "✅ XML successfully converted to JSON!<br>";
echo "📁 JSON file created: <a href='$jsonFile'>$jsonFile</a><br><br>";

// Display JSON content
echo "<h2>JSON Content:</h2>";
echo "<pre style='background: #f5f5f5; padding: 20px; border-radius: 8px;'>";
echo htmlspecialchars($json);
echo "</pre>";

// Also create a more structured JSON with better organization
$struktureeritudData = [
    'salon' => [
        'nimi' => (string)$xml->salon->nimi,
        'aadress' => (string)$xml->salon->aadress,
        'telefon' => (string)$xml->salon->telefon,
        'email' => (string)$xml->salon->email,
        'lahtiolekuajad' => [
            'tööpäevad' => (string)$xml->salon->lahtiolekuajad->tööpäevad,
            'laupäev' => (string)$xml->salon->lahtiolekuajad->laupäev,
            'pühapäev' => (string)$xml->salon->lahtiolekuajad->pühapäev
        ]
    ],
    'teenused' => [],
    'broneeringud' => []
];

// Add services
foreach ($xml->teenused->teenus as $teenus) {
    $struktureeritudData['teenused'][] = [
        'id' => (int)$teenus['id'],
        'kategooria' => (string)$teenus['kategooria'],
        'nimi' => (string)$teenus->nimi,
        'kirjeldus' => (string)$teenus->kirjeldus,
        'kestus' => (int)$teenus->kestus,
        'hind' => (float)$teenus->hind,
        'töötaja' => (string)$teenus->töötaja
    ];
}

// Add bookings
foreach ($xml->broneeringud->broneering as $broneering) {
    $struktureeritudData['broneeringud'][] = [
        'id' => (int)$broneering['id'],
        'klient' => [
            'nimi' => (string)$broneering->klient->nimi,
            'email' => (string)$broneering->klient->email,
            'telefon' => (string)$broneering->klient->telefon
        ],
        'teenus_id' => (int)$broneering->teenus_id,
        'kuupäev' => (string)$broneering->kuupäev,
        'algusaeg' => (string)$broneering->algusaeg,
        'lõppaeg' => (string)$broneering->lõppaeg,
        'staatus' => (string)$broneering->staatus,
        'makstud' => (string)$broneering->makstud
    ];
}

// Save structured JSON
$struktureeritudJson = json_encode($struktureeritudData, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
$struktureeritudFile = 'teenused-structured.json';
file_put_contents($struktureeritudFile, $struktureeritudJson);

echo "<br>✅ Structured JSON also created: <a href='$struktureeritudFile'>$struktureeritudFile</a><br><br>";

echo "<h2>Structured JSON Content:</h2>";
echo "<pre style='background: #e3f2fd; padding: 20px; border-radius: 8px;'>";
echo htmlspecialchars($struktureeritudJson);
echo "</pre>";
?>
