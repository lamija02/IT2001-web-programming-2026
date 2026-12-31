FROM php:8.3-apache

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates libcurl4-openssl-dev libonig-dev unzip \
    && docker-php-ext-install -j"$(nproc)" curl mbstring pdo_mysql \
    && a2enmod headers rewrite \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer
COPY frontend/ /var/www/html/frontend/
COPY backend/ /var/www/html/backend/
COPY index.php /var/www/html/index.php
COPY docker/000-default.conf /etc/apache2/sites-available/000-default.conf
COPY docker/start-apache.sh /usr/local/bin/start-apache.sh

WORKDIR /var/www/html/backend
RUN composer install --no-dev --no-interaction --prefer-dist --optimize-autoloader \
    && mkdir -p /var/www/html/backend/logs \
    && chown -R www-data:www-data /var/www/html/backend/logs \
    && chmod +x /usr/local/bin/start-apache.sh

ENV PORT=8080
EXPOSE 8080

ENTRYPOINT ["/usr/local/bin/start-apache.sh"]
CMD ["apache2-foreground"]
