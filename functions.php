<?php
/**
 * Studio Le Chevallier — Theme Functions
 * 1. Contact Form REST API endpoint (/wp-json/slc/v1/contact)
 * 2. GitHub Auto-Deploy REST API endpoint (/wp-json/slc/v1/deploy) + Admin UI
 */

if (!defined('ABSPATH')) {
    exit;
}

define('SLC_GITHUB_REPO', 'raoulb545/studiolechevallier');
define('SLC_GITHUB_BRANCH', 'main');
define('SLC_TOKEN_OPTION', 'slc_github_deploy_token');
define('SLC_DEPLOY_LOG_OPTION', 'slc_github_last_deploy');
define('SLC_STATS_OPTION', 'slc_site_visit_stats');

/**
 * Check if current request targets the dedicated Articles / Columns route
 * (supports /articulos/ as well as clean article paths /articulos/<slug>/).
 */
function slc_is_articles_route() {
    $req = isset($_SERVER['REQUEST_URI']) ? wp_parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) : '';
    $path = trim((string) $req, '/');
    if (in_array($path, ['articulos', 'columnas', 'writing', 'articulos.html'], true)) {
        return true;
    }
    return (bool) preg_match('#^articulos/[^/]+$#', $path);
}

/**
 * Check if current request targets the dedicated full Portfolio page (/portafolio/).
 */
function slc_is_portfolio_route() {
    $req = isset($_SERVER['REQUEST_URI']) ? wp_parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) : '';
    $path = trim((string) $req, '/');
    return in_array($path, ['portafolio', 'portfolio', 'portafolio.html', 'proyectos'], true);
}

/**
 * Check if current request targets the interactive 3D Showroom (/showroom/).
 */
function slc_is_showroom_route() {
    $req = isset($_SERVER['REQUEST_URI']) ? wp_parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) : '';
    $path = trim((string) $req, '/');
    return in_array($path, ['showroom', 'showroom.html', 'tienda-3d', 'galeria-3d'], true);
}

/**
 * Check if current request targets a clean individual project route (/proyecto/<id>/).
 */
function slc_is_project_route() {
    $req = isset($_SERVER['REQUEST_URI']) ? wp_parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) : '';
    $path = trim((string) $req, '/');
    return (bool) preg_match('#^proyecto/[^/]+$#', $path);
}

/**
 * Prevent WordPress from returning HTTP 404 or canonical-redirecting our virtual
 * /portafolio/, /showroom/, /articulos/, /articulos/<slug>/ and /proyecto/<id>/ routes.
 */
add_filter('pre_handle_404', function ($preempt, $wp_query) {
    if (!is_admin() && (slc_is_articles_route() || slc_is_portfolio_route() || slc_is_showroom_route() || slc_is_project_route())) {
        $wp_query->is_404 = false;
        return true;
    }
    return $preempt;
}, 10, 2);

add_filter('redirect_canonical', function ($redirect_url) {
    if (!is_admin() && (slc_is_articles_route() || slc_is_portfolio_route() || slc_is_showroom_route() || slc_is_project_route())) {
        return false;
    }
    return $redirect_url;
}, PHP_INT_MAX);

/**
 * Serve virtual /portafolio/, /showroom/, /articulos/, /articulos/<slug>/ and /proyecto/<id>/ routes early on init
 * so legacy 404/SEO redirect plugins cannot 301-redirect them back to the homepage.
 */
add_action('init', function () {
    if (is_admin() || (defined('REST_REQUEST') && REST_REQUEST)) {
        return;
    }
    if (slc_is_articles_route() || slc_is_portfolio_route() || slc_is_showroom_route() || slc_is_project_route()) {
        $slc_index = get_template_directory() . '/index.php';
        if (file_exists($slc_index)) {
            status_header(200);
            header('Content-Type: text/html; charset=UTF-8');
            require $slc_index;
            exit;
        }
    }
}, 20);

/**
 * Serve a clean, canonical sitemap.xml listing only real Studio Le Chevallier URLs
 * (overrides legacy AI Globe / WooCommerce demo sitemaps from AIOSEO).
 */
add_action('init', function () {
    $req  = isset($_SERVER['REQUEST_URI']) ? wp_parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) : '';
    $path = trim((string) $req, '/');

    if ($path === 'sitemap.xml' || $path === 'wp-sitemap.xml') {
        $theme_dir = get_template_directory();
        $home_mod  = file_exists($theme_dir . '/index.html') ? gmdate('c', filemtime($theme_dir . '/index.html')) : gmdate('c');
        $art_mod   = file_exists($theme_dir . '/articles-data.js') ? gmdate('c', filemtime($theme_dir . '/articles-data.js')) : gmdate('c');

        status_header(200);
        header('Content-Type: application/xml; charset=UTF-8');
        header('X-Robots-Tag: noindex, follow');
        echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
        echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
        echo "  <url>\n";
        echo "    <loc>https://studiolechevallier.com/</loc>\n";
        echo "    <lastmod>{$home_mod}</lastmod>\n";
        echo "    <changefreq>weekly</changefreq>\n";
        echo "    <priority>1.0</priority>\n";
        echo "  </url>\n";
        echo "  <url>\n";
        echo "    <loc>https://studiolechevallier.com/portafolio/</loc>\n";
        echo "    <lastmod>{$home_mod}</lastmod>\n";
        echo "    <changefreq>weekly</changefreq>\n";
        echo "    <priority>0.9</priority>\n";
        echo "  </url>\n";
        echo "  <url>\n";
        echo "    <loc>https://studiolechevallier.com/showroom/</loc>\n";
        echo "    <lastmod>{$home_mod}</lastmod>\n";
        echo "    <changefreq>weekly</changefreq>\n";
        echo "    <priority>0.9</priority>\n";
        echo "  </url>\n";
        echo "  <url>\n";
        echo "    <loc>https://studiolechevallier.com/articulos/</loc>\n";
        echo "    <lastmod>{$art_mod}</lastmod>\n";
        echo "    <changefreq>monthly</changefreq>\n";
        echo "    <priority>0.8</priority>\n";
        echo "  </url>\n";
        echo "</urlset>\n";
        exit;
    }
}, 1);

/**
 * Clean robots.txt pointing crawlers straight to our canonical sitemap.xml.
 */
add_filter('robots_txt', function () {
    return "User-agent: *\n"
         . "Allow: /\n"
         . "Disallow: /wp-admin/\n"
         . "Allow: /wp-admin/admin-ajax.php\n"
         . "Disallow: /wp-json/\n"
         . "Disallow: /*?add-to-cart=\n\n"
         . "Sitemap: https://studiolechevallier.com/sitemap.xml\n";
}, PHP_INT_MAX);

/**
 * Always render Studio Le Chevallier's index.php on the public frontend,
 * preventing legacy page builders (e.g. Elementor) from hijacking template_include.
 */
add_filter('template_include', function ($template) {
    if (!is_admin()) {
        $slc_index = get_template_directory() . '/index.php';
        if (file_exists($slc_index)) {
            return $slc_index;
        }
    }
    return $template;
}, PHP_INT_MAX);

/**
 * Ensure a cryptographically strong deploy token exists in WP options (never in Git).
 */
function slc_get_or_create_deploy_token() {
    $token = get_option(SLC_TOKEN_OPTION, '');
    if (!is_string($token) || strlen($token) < 32) {
        $token = bin2hex(random_bytes(32));
        update_option(SLC_TOKEN_OPTION, $token, false);
    }
    return $token;
}
add_action('after_switch_theme', 'slc_get_or_create_deploy_token');
add_action('init', function () {
    if (!get_option(SLC_TOKEN_OPTION, '')) {
        slc_get_or_create_deploy_token();
    }
});

/**
 * Register REST API endpoints for contact form and GitHub auto-deploy.
 */
add_action('rest_api_init', function () {
    // Public Contact Form endpoint
    register_rest_route('slc/v1', '/contact', [
        'methods'             => 'POST',
        'callback'            => 'slc_handle_contact_form',
        'permission_callback' => '__return_true',
    ]);

    // Authenticated GitHub Auto-Deploy endpoint
    register_rest_route('slc/v1', '/deploy', [
        'methods'             => 'POST',
        'callback'            => 'slc_handle_github_deploy',
        'permission_callback' => 'slc_verify_deploy_permission',
    ]);

    // Public Visit & Article Read Counter endpoints (privacy-friendly, no cookies)
    register_rest_route('slc/v1', '/stats', [
        'methods'             => 'GET',
        'callback'            => 'slc_handle_get_stats',
        'permission_callback' => '__return_true',
    ]);

    register_rest_route('slc/v1', '/stats/hit', [
        'methods'             => 'POST',
        'callback'            => 'slc_handle_stats_hit',
        'permission_callback' => '__return_true',
    ]);
});

/**
 * Retrieve normalized site & article visit stats from wp_options.
 */
function slc_get_stats_data() {
    $stats = get_option(SLC_STATS_OPTION, []);
    if (!is_array($stats)) {
        $stats = [];
    }
    $articles = isset($stats['articles']) && is_array($stats['articles']) ? $stats['articles'] : [];
    $likes    = isset($stats['likes']) && is_array($stats['likes']) ? $stats['likes'] : [];
    return [
        'site_views'          => max(0, intval($stats['site_views'] ?? 0)),
        'articles_page_views' => max(0, intval($stats['articles_page_views'] ?? 0)),
        'articles'            => $articles,
        'likes'               => $likes,
    ];
}

/**
 * Return current live stats (with no-cache headers so LiteSpeed never serves stale counts).
 */
function slc_handle_get_stats(WP_REST_Request $request) {
    $stats = slc_get_stats_data();
    $total_reads = 0;
    foreach ($stats['articles'] as $cnt) {
        $total_reads += max(0, intval($cnt));
    }
    $total_likes = 0;
    foreach ($stats['likes'] as $cnt) {
        $total_likes += max(0, intval($cnt));
    }

    $resp = new WP_REST_Response([
        'ok'                  => true,
        'site_views'          => $stats['site_views'],
        'articles_page_views' => $stats['articles_page_views'],
        'total_article_reads' => $total_reads,
        'total_article_likes' => $total_likes,
        'articles'            => (object) $stats['articles'],
        'likes'               => (object) $stats['likes'],
    ], 200);
    $resp->header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
    $resp->header('X-LiteSpeed-Cache-Control', 'no-cache');
    return $resp;
}

/**
 * Increment site visit, articles page visit, or individual article read count.
 */
function slc_handle_stats_hit(WP_REST_Request $request) {
    $data = $request->get_json_params();
    if (!is_array($data)) {
        $data = $request->get_body_params();
    }

    // Basic bot User-Agent filter so crawlers don't inflate human visits
    $ua = strtolower((string) ($request->get_header('user-agent') ?? ''));
    if ($ua === '' || preg_match('/bot|crawl|spider|slurp|mediapartners|facebookexternalhit|preview/i', $ua)) {
        return slc_handle_get_stats($request);
    }

    $type = sanitize_key($data['type'] ?? '');
    $stats = slc_get_stats_data();
    $changed = false;

    if ($type === 'site') {
        $stats['site_views']++;
        $changed = true;
    } elseif ($type === 'articles_page') {
        $stats['articles_page_views']++;
        $changed = true;
    } elseif ($type === 'article') {
        $article_id = substr(sanitize_key($data['id'] ?? ''), 0, 64);
        if ($article_id !== '' && count($stats['articles']) < 500) {
            $current = intval($stats['articles'][$article_id] ?? 0);
            $stats['articles'][$article_id] = $current + 1;
            $changed = true;
        }
    } elseif ($type === 'like' || $type === 'unlike') {
        $article_id = substr(sanitize_key($data['id'] ?? ''), 0, 64);
        if ($article_id !== '' && count($stats['likes']) < 500) {
            $current = max(0, intval($stats['likes'][$article_id] ?? 0));
            $stats['likes'][$article_id] = ($type === 'like') ? ($current + 1) : max(0, $current - 1);
            $changed = true;
        }
    }

    if ($changed) {
        update_option(SLC_STATS_OPTION, $stats, false);
    }

    return slc_handle_get_stats($request);
}

/**
 * Contact Form handler — sends to raoul@studiolechevallier.com via wp_mail().
 */
function slc_handle_contact_form(WP_REST_Request $request) {
    $data = $request->get_json_params();
    if (!is_array($data)) {
        $data = $request->get_body_params();
    }

    // Honeypot anti-spam
    if (!empty($data['website'])) {
        return new WP_REST_Response(['ok' => true], 200);
    }

    $name    = sanitize_text_field($data['name'] ?? '');
    $email   = sanitize_email($data['email'] ?? '');
    $topic   = sanitize_text_field($data['topic'] ?? 'Contacto Web');
    $message = sanitize_textarea_field($data['message'] ?? '');

    if ($name === '' || $message === '' || !is_email($email)) {
        return new WP_REST_Response([
            'ok'    => false,
            'error' => 'Por favor completa nombre, correo válido y mensaje.',
        ], 400);
    }

    $safe_name  = str_replace(["\r", "\n"], ' ', $name);
    $safe_email = str_replace(["\r", "\n"], '', $email);
    $safe_topic = str_replace(["\r", "\n"], ' ', $topic);

    $to      = 'raoul@studiolechevallier.com';
    $subject = "[Studio Le Chevallier] {$safe_topic} — {$safe_name}";
    $body    = "Nuevo mensaje desde studiolechevallier.com\n"
             . "=========================================\n\n"
             . "Nombre: {$safe_name}\n"
             . "Correo: {$safe_email}\n"
             . "Motivo: {$safe_topic}\n\n"
             . "Mensaje:\n{$message}\n";

    $headers = [
        'Content-Type: text/plain; charset=UTF-8',
        'From: Studio Le Chevallier Web <raoul@studiolechevallier.com>',
        "Reply-To: {$safe_name} <{$safe_email}>",
    ];

    $sent = wp_mail($to, $subject, $body, $headers);

    if ($sent) {
        return new WP_REST_Response(['ok' => true], 200);
    }

    return new WP_REST_Response([
        'ok'    => false,
        'error' => 'No se pudo enviar automáticamente. Usa el enlace directo de correo.',
    ], 500);
}

/**
 * Verify deploy request via constant-time token check or WP Admin session.
 */
function slc_verify_deploy_permission(WP_REST_Request $request) {
    if (current_user_can('manage_options')) {
        return true;
    }

    $expected = slc_get_or_create_deploy_token();
    $provided = $request->get_header('x-slc-deploy-token');

    if (is_string($provided) && $provided !== '' && hash_equals($expected, trim($provided))) {
        return true;
    }

    return new WP_Error('slc_unauthorized', 'Invalid deploy token.', ['status' => 403]);
}

/**
 * Recursively copy directory contents, skipping git/config files.
 */
function slc_recursive_copy($src, $dst, &$count, $skip = []) {
    if (!is_dir($dst)) {
        wp_mkdir_p($dst);
    }
    $items = scandir($src);
    if (!is_array($items)) {
        return;
    }
    foreach ($items as $item) {
        if ($item === '.' || $item === '..' || in_array($item, $skip, true)) {
            continue;
        }
        $src_path = $src . DIRECTORY_SEPARATOR . $item;
        $dst_path = $dst . DIRECTORY_SEPARATOR . $item;
        if (is_dir($src_path)) {
            slc_recursive_copy($src_path, $dst_path, $count, $skip);
        } else {
            if (@copy($src_path, $dst_path)) {
                $count++;
            }
        }
    }
}

/**
 * Recursively remove a temporary directory.
 */
function slc_recursive_delete($dir) {
    if (!is_dir($dir)) {
        return;
    }
    $items = scandir($dir);
    if (!is_array($items)) {
        return;
    }
    foreach ($items as $item) {
        if ($item === '.' || $item === '..') {
            continue;
        }
        $path = $dir . DIRECTORY_SEPARATOR . $item;
        if (is_dir($path)) {
            slc_recursive_delete($path);
        } else {
            @unlink($path);
        }
    }
    @rmdir($dir);
}

/**
 * Download latest main branch from GitHub and update the active theme cleanly.
 */
function slc_sync_from_github() {
    if (!class_exists('ZipArchive')) {
        return new WP_Error('slc_no_zip', 'PHP ZipArchive extension is not available.');
    }

    $zip_url = sprintf(
        'https://api.github.com/repos/%s/zipball/%s',
        SLC_GITHUB_REPO,
        SLC_GITHUB_BRANCH
    );

    $tmp_zip = wp_tempnam('slc-github-sync.zip');
    if (!$tmp_zip) {
        return new WP_Error('slc_tmp_fail', 'Could not create temporary zip file.');
    }

    $response = wp_remote_get($zip_url, [
        'timeout'  => 60,
        'stream'   => true,
        'filename' => $tmp_zip,
        'headers'  => [
            'User-Agent' => 'StudioLeChevallier-WP-Deploy/1.0',
            'Accept'     => 'application/vnd.github+json',
        ],
    ]);

    if (is_wp_error($response)) {
        @unlink($tmp_zip);
        return $response;
    }

    $http_code = wp_remote_retrieve_response_code($response);
    if ($http_code < 200 || $http_code >= 300) {
        @unlink($tmp_zip);
        return new WP_Error('slc_github_http', 'GitHub download failed with HTTP ' . $http_code);
    }

    $extract_dir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'slc-deploy-' . uniqid('', true);
    wp_mkdir_p($extract_dir);

    $zip = new ZipArchive();
    if ($zip->open($tmp_zip) !== true) {
        @unlink($tmp_zip);
        slc_recursive_delete($extract_dir);
        return new WP_Error('slc_zip_open', 'Could not open downloaded GitHub archive.');
    }

    $zip->extractTo($extract_dir);
    $zip->close();
    @unlink($tmp_zip);

    $entries = array_values(array_filter(scandir($extract_dir) ?: [], function ($e) use ($extract_dir) {
        return $e !== '.' && $e !== '..' && is_dir($extract_dir . DIRECTORY_SEPARATOR . $e);
    }));

    if (empty($entries)) {
        slc_recursive_delete($extract_dir);
        return new WP_Error('slc_empty_zip', 'Extracted GitHub archive was empty.');
    }

    $source_root = $extract_dir . DIRECTORY_SEPARATOR . $entries[0];
    if (!file_exists($source_root . DIRECTORY_SEPARATOR . 'index.html')) {
        slc_recursive_delete($extract_dir);
        return new WP_Error('slc_invalid_archive', 'index.html missing from GitHub archive.');
    }

    $theme_dir = get_template_directory();
    $files_updated = 0;
    $skip = ['.git', '.github', '.gitignore', '.htaccess', '.DS_Store', 'Thumbs.db'];

    slc_recursive_copy($source_root, $theme_dir, $files_updated, $skip);
    slc_recursive_delete($extract_dir);

    // Purge caches (Hostinger LiteSpeed Cache + WP object cache)
    if (function_exists('wp_cache_flush')) {
        wp_cache_flush();
    }
    do_action('litespeed_purge_all');

    $result = [
        'ok'            => true,
        'repo'          => SLC_GITHUB_REPO,
        'branch'        => SLC_GITHUB_BRANCH,
        'source_dir'    => $entries[0],
        'files_updated' => $files_updated,
        'deployed_at'   => gmdate('c'),
    ];
    update_option(SLC_DEPLOY_LOG_OPTION, $result, false);

    return $result;
}

/**
 * REST callback for /wp-json/slc/v1/deploy
 */
function slc_handle_github_deploy(WP_REST_Request $request) {
    $result = slc_sync_from_github();
    if (is_wp_error($result)) {
        return new WP_REST_Response([
            'ok'    => false,
            'error' => $result->get_error_message(),
            'code'  => $result->get_error_code(),
        ], 500);
    }
    return new WP_REST_Response($result, 200);
}

/**
 * Admin screen under Appearance -> GitHub Auto-Deploy (Administrators only).
 */
add_action('admin_menu', function () {
    add_theme_page(
        'GitHub Auto-Deploy',
        'GitHub Auto-Deploy',
        'manage_options',
        'slc-github-deploy',
        'slc_render_deploy_admin_page'
    );
});

function slc_render_deploy_admin_page() {
    if (!current_user_can('manage_options')) {
        return;
    }

    $notice = '';
    if (isset($_POST['slc_sync_now']) && check_admin_referer('slc_deploy_action')) {
        $res = slc_sync_from_github();
        if (is_wp_error($res)) {
            $notice = '<div class="notice notice-error"><p>Error al sincronizar: ' . esc_html($res->get_error_message()) . '</p></div>';
        } else {
            $notice = '<div class="notice notice-success"><p>Sincronizado correctamente desde GitHub (' . intval($res['files_updated']) . ' archivos actualizados).</p></div>';
        }
    } elseif (isset($_POST['slc_regen_token']) && check_admin_referer('slc_deploy_action')) {
        $new_token = bin2hex(random_bytes(32));
        update_option(SLC_TOKEN_OPTION, $new_token, false);
        $notice = '<div class="notice notice-warning"><p>Token regenerado. Recuerda actualizar el secret WP_DEPLOY_TOKEN en GitHub.</p></div>';
    } elseif (isset($_POST['slc_reset_stats']) && check_admin_referer('slc_deploy_action')) {
        update_option(SLC_STATS_OPTION, ['site_views' => 0, 'articles_page_views' => 0, 'articles' => [], 'likes' => []], false);
        $notice = '<div class="notice notice-info"><p>Contadores de visitas, lecturas y me gusta reiniciados a 0.</p></div>';
    }

    $token    = slc_get_or_create_deploy_token();
    $endpoint = rest_url('slc/v1/deploy');
    $last     = get_option(SLC_DEPLOY_LOG_OPTION, null);
    $stats    = slc_get_stats_data();
    $art_reads = $stats['articles'];
    $art_likes = $stats['likes'];
    arsort($art_reads);
    $total_reads = array_sum(array_map('intval', $art_reads));
    $total_likes = array_sum(array_map('intval', $art_likes));

    $article_titles = [];
    $art_file = get_template_directory() . '/articles-data.js';
    if (file_exists($art_file)) {
        $raw_js = (string) file_get_contents($art_file);
        $marker = strpos($raw_js, 'window.STUDIO_ARTICLES');
        $pos = $marker !== false ? strpos($raw_js, '[', $marker) : false;
        if ($pos !== false) {
            $decoded = json_decode(rtrim(substr($raw_js, $pos), "; \r\n\t"), true);
            if (is_array($decoded)) {
                foreach ($decoded as $item) {
                    if (!empty($item['id']) && !empty($item['title'])) {
                        $article_titles[strtolower((string) $item['id'])] = (string) $item['title'];
                    }
                }
            }
        }
    }
    ?>
    <div class="wrap">
        <h1>Studio Le Chevallier — GitHub Auto-Deploy &amp; Estadísticas</h1>
        <?php echo $notice; ?>
        <p>Repositorio conectado: <strong><code><?php echo esc_html(SLC_GITHUB_REPO); ?></code></strong> (rama <code><?php echo esc_html(SLC_GITHUB_BRANCH); ?></code>)</p>

        <h2>Estadísticas de Visitas y Lecturas</h2>
        <div style="display:flex;gap:16px;flex-wrap:wrap;margin:12px 0 20px;">
            <div style="background:#fff;border:1px solid #dcdcde;border-radius:8px;padding:14px 20px;min-width:180px;">
                <div style="font-size:12px;color:#646970;text-transform:uppercase;">Visitas Página Inicio</div>
                <div style="font-size:28px;font-weight:700;margin-top:4px;"><?php echo intval($stats['site_views']); ?></div>
            </div>
            <div style="background:#fff;border:1px solid #dcdcde;border-radius:8px;padding:14px 20px;min-width:180px;">
                <div style="font-size:12px;color:#646970;text-transform:uppercase;">Visitas Sección Artículos</div>
                <div style="font-size:28px;font-weight:700;margin-top:4px;"><?php echo intval($stats['articles_page_views']); ?></div>
            </div>
            <div style="background:#fff;border:1px solid #dcdcde;border-radius:8px;padding:14px 20px;min-width:180px;">
                <div style="font-size:12px;color:#646970;text-transform:uppercase;">Lecturas de Artículos</div>
                <div style="font-size:28px;font-weight:700;margin-top:4px;"><?php echo intval($total_reads); ?></div>
            </div>
            <div style="background:#fff;border:1px solid #dcdcde;border-radius:8px;padding:14px 20px;min-width:180px;">
                <div style="font-size:12px;color:#646970;text-transform:uppercase;">Me gusta (Artículos)</div>
                <div style="font-size:28px;font-weight:700;margin-top:4px;"><?php echo intval($total_likes); ?></div>
            </div>
        </div>

        <?php if (!empty($art_reads)) : ?>
            <h3>Artículos más leídos</h3>
            <table class="widefat striped" style="max-width:820px;margin-bottom:24px;">
                <thead><tr><th>Artículo</th><th>ID</th><th style="width:100px;">Lecturas</th><th style="width:100px;">Me gusta</th></tr></thead>
                <tbody>
                <?php foreach (array_slice($art_reads, 0, 20, true) as $aid => $cnt) :
                    $title = $article_titles[strtolower((string) $aid)] ?? 'Artículo';
                    $lcnt  = intval($art_likes[$aid] ?? 0);
                ?>
                    <tr>
                        <td><?php echo esc_html($title); ?></td>
                        <td><code><?php echo esc_html($aid); ?></code></td>
                        <td><strong><?php echo intval($cnt); ?></strong></td>
                        <td><strong><?php echo $lcnt; ?></strong></td>
                    </tr>
                <?php endforeach; ?>
                </tbody>
            </table>
        <?php endif; ?>

        <h2>Conexión GitHub Auto-Deploy</h2>
        <table class="form-table" role="presentation">
            <tr>
                <th scope="row">Endpoint de despliegue</th>
                <td><input type="text" readonly class="large-text code" id="slc-deploy-endpoint" value="<?php echo esc_attr($endpoint); ?>" /></td>
            </tr>
            <tr>
                <th scope="row">Deploy Token (WP_DEPLOY_TOKEN)</th>
                <td><input type="text" readonly class="large-text code" id="slc-deploy-token" value="<?php echo esc_attr($token); ?>" /></td>
            </tr>
            <tr>
                <th scope="row">Último despliegue</th>
                <td>
                    <?php if (is_array($last)) : ?>
                        <code><?php echo esc_html($last['deployed_at'] ?? ''); ?></code> —
                        <?php echo intval($last['files_updated'] ?? 0); ?> archivos
                        (<code><?php echo esc_html($last['source_dir'] ?? ''); ?></code>)
                    <?php else : ?>
                        <em>Aún no se ha ejecutado una sincronización automática.</em>
                    <?php endif; ?>
                </td>
            </tr>
        </table>

        <form method="post" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px;">
            <?php wp_nonce_field('slc_deploy_action'); ?>
            <button type="submit" name="slc_sync_now" class="button button-primary">Sincronizar ahora desde GitHub</button>
            <button type="submit" name="slc_regen_token" class="button">Regenerar token</button>
            <button type="submit" name="slc_reset_stats" class="button" onclick="return confirm('¿Reiniciar los contadores de visitas y lecturas a 0?');">Reiniciar contadores</button>
        </form>
    </div>
    <?php
}
