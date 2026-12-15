import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Guards the Apache security rules shipped in public/.htaccess.
const htaccess = readFileSync(resolve(__dirname, '../public/.htaccess'), 'utf8');

describe('.htaccess security', () => {
  it.each([
    'Content-Security-Policy',
    'Strict-Transport-Security',
    'X-Content-Type-Options "nosniff"',
    'X-Frame-Options "DENY"',
    'Referrer-Policy',
    'Permissions-Policy',
    'Cross-Origin-Opener-Policy',
  ])('sends %s', (header) => {
    expect(htaccess).toContain(header);
  });

  it('only allows this site to run scripts and blocks framing', () => {
    const csp = htaccess.match(/Content-Security-Policy "([^"]+)"/)[1];
    expect(csp).toContain("script-src 'self';");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toMatch(/script-src[^;]*'unsafe-(inline|eval)'/);
  });

  it('hides dotfiles, source maps and directory listings, and forces HTTPS', () => {
    expect(htaccess).toContain('Options -Indexes');
    expect(htaccess).toMatch(/RewriteRule \(\^\|\/\)\\\. - \[F,L\]/);
    expect(htaccess).toMatch(/FilesMatch "[^"]*map\|/);
    expect(htaccess).toContain('RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]');
  });
});
