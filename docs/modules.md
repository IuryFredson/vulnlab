# Vulnerability Modules

## SQL Injection

The vulnerable path builds a SQL query by concatenating input. The secure path uses bound parameters, so user input is treated only as data.

## XSS

The vulnerable path returns user-provided HTML without escaping. The secure path encodes special characters before the content is rendered.

## JWT/Auth

The vulnerable path accepts role claims from the request. The secure path ignores the claimed role and checks the server-known user record.
