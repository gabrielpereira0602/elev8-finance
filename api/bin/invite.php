<?php
declare(strict_types=1);
// Invite-only beta. Usage: php bin/invite.php email@exemplo.com
// Prints a one-time link (valid 24h). The person opens it and chooses their own password.
require dirname(__DIR__) . '/vendor/autoload.php';
$config = require (getenv('FINANCE_CONFIG') ?: dirname(__DIR__, 2) . '/finance-private/config.php');
$email = mb_strtolower(trim((string) ($argv[1] ?? '')));
if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    fwrite(STDERR, "Uso: php bin/invite.php email\n");
    exit(1);
}
$app = new Elev8\Finance\App(Elev8\Finance\Db::connect($config['db']), $config);
echo $config['app_origin'] . '/#/convite?t=' . $app->users->invite($email) . "\n";
