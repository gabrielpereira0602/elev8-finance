<?php
declare(strict_types=1);
// One-time server setup. Usage: php bin/init-config.php DB_PASSWORD
// Writes finance-private/config.php OUTSIDE public_html with freshly generated keys
// (never printed), locks permissions, then runs the migrations.
// Refuses to overwrite an existing config so the encryption key is never replaced.
require __DIR__ . '/_config.php';
$path = finance_config_path();
$dir = dirname($path);
$pass = $argv[1] ?? '';
if (file_exists($path)) {
    echo "config ja existe, nada foi sobrescrito\n";
} else {
    if ($pass === '') {
        fwrite(STDERR, "informe a senha do banco\n");
        exit(1);
    }
    if (!is_dir($dir) && !mkdir($dir, 0700, true)) {
        fwrite(STDERR, "nao consegui criar a pasta privada\n");
        exit(1);
    }
    $user = get_current_user() . '_finance';
    $config = [
        'db' => ['host' => '127.0.0.1', 'port' => 3306, 'name' => $user, 'user' => $user, 'pass' => $pass],
        'encryption_key' => base64_encode(random_bytes(32)),
        'pepper' => bin2hex(random_bytes(32)),
        'app_origin' => 'https://finance.elev8solucoes.com.br',
        'cookie_secure' => true,
    ];
    $php = "<?php\n// elev8 finance · production config. Lives OUTSIDE public_html. Never commit.\n"
        . "// Back up encryption_key separately: without it descriptions and notes are unreadable.\n"
        . 'return ' . var_export($config, true) . ";\n";
    if (file_put_contents($path, $php, LOCK_EX) === false) {
        fwrite(STDERR, "falha ao gravar config\n");
        exit(1);
    }
    echo "config criado\n";
}
@chmod($path, 0600);
@chmod($dir, 0700);
putenv('FINANCE_CONFIG=' . $path);
passthru(escapeshellarg(PHP_BINARY) . ' ' . escapeshellarg(__DIR__ . '/migrate.php') . ' 2>&1', $rc);
echo "migrate rc=$rc\n";
exit($rc);
