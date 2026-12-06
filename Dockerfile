# Use official PHP with Apache image
FROM php:8.4-apache

# Copy only the site folder to Apache public directory
COPY site/ /var/www/html/

# Document Apache port
EXPOSE 80