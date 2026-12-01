<?php
declare(strict_types=1);
// Resolves the config path for CLI scripts.
// Order: FINANCE_CONFIG env → production layout (public_html/_app/bin → <domain>/finance-private) → dev layout.
function finance_config_path(): string
{
    $env = getenv('FINANCE_CONFIG');
    if ($env) {
        return $env;
    }
    $app = dirname(__DIR__);
    if (basename($app) === '_app') {
        return dirname($app, 2) . '/finance-private/config.php';
    }
    return dirname($app, 2) . '/finance-private/config.php';
}
