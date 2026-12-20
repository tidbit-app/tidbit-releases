// Production Serverless Handler for /api/download
// Redirects to the configured production APK host (GitHub Releases, Cloudflare R2, Firebase Storage)
// with Content-Disposition headers for direct background downloading.

const ALLOWED_APK_HOSTS = new Set([
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
]);

export default function handler(req, res) {
  const defaultUrl =
    'https://github.com/tidbit-app/tidbit-releases/releases/latest/download/tidbit-app-release.apk';
  const configured = process.env.APK_DOWNLOAD_URL || defaultUrl;

  let downloadUrl = defaultUrl;
  try {
    const parsed = new URL(configured);
    if (parsed.protocol === 'https:' && ALLOWED_APK_HOSTS.has(parsed.hostname)) {
      downloadUrl = parsed.toString();
    } else {
      console.warn('Ignoring untrusted APK_DOWNLOAD_URL host:', parsed.hostname);
    }
  } catch {
    console.warn('Ignoring malformed APK_DOWNLOAD_URL');
  }

  // Instruct browser to download directly as an attachment without page navigation
  res.setHeader('Content-Disposition', 'attachment; filename="tidbit-v2.1.4.apk"');
  res.setHeader('Content-Type', 'application/vnd.android.package-archive');
  return res.redirect(302, downloadUrl);
}

