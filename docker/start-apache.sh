#!/bin/sh
set -eu

port="${PORT:-8080}"
sed -ri "s/Listen 80/Listen ${port}/g" /etc/apache2/ports.conf
sed -ri "s/<VirtualHost \*:80>/<VirtualHost *:${port}>/g" /etc/apache2/sites-available/000-default.conf

exec /usr/local/bin/docker-php-entrypoint "$@"
