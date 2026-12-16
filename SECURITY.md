# Security Policy

## Supported Versions

Only the latest commit on `main` is actively maintained.

## Secret Hygiene

- Never commit `.env.local`, BrowserStack credentials, or signing keystores/certificates.
- Use GitHub Actions Secrets (`BROWSERSTACK_USERNAME`, `BROWSERSTACK_ACCESS_KEY`) for cloud device farms.
- Automated dependency audits run weekly and on every push via `.github/workflows/security.yml` and `.github/dependabot.yml`.

## Reporting a Vulnerability

Please report security issues privately via GitHub Security Advisories on this repository.
