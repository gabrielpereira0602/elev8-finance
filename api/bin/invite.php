<?php
declare(strict_types=1);
// Invite-only beta. Usage: php bin/invite.php email@exemplo.com   (or no e-mail: open invite, the person types their own)
// Prints a one-time link (valid 24h). The person opens it and chooses their own password.
require dirname(__DIR__) . '/vendor/autoload.php';
require __DIR__ . '/_config.php';
$config = require finance_config_path();
$email = mb_strtolower(trim((string) ($argv[1] ?? '')));
if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    fwrite(STDERR, "Uso: php bin/invite.php email\n");
    exit(1);
}
$app = new Elev8\Finance\App(Elev8\Finance\Db::connect($config['db']), $config);
echo $config['app_origin'] . '/#/convite?t=' . $app->users->invite($email === '' ? null : $email) . "\n";
