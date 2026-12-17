<?php
/**
 * Studio Le Chevallier — Main Theme Template
 * Renders index.html (homepage) or articulos.html (/articulos/) cleanly inside WordPress.
 */

if (!defined('ABSPATH')) {
    exit;
}

$theme_dir   = get_template_directory();
$theme_uri   = trailingslashit(get_template_directory_uri());
$home_url    = trailingslashit(home_url('/'));
$req_path    = isset($_SERVER['REQUEST_URI']) ? trim((string) wp_parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/') : '';
$is_articles  = function_exists('slc_is_articles_route') && slc_is_articles_route();
$is_portfolio = function_exists('slc_is_portfolio_route') && slc_is_portfolio_route();
$is_showroom  = function_exists('slc_is_showroom_route') && slc_is_showroom_route();
$is_project   = function_exists('slc_is_project_route') && slc_is_project_route();

$html_file = $theme_dir . ($is_showroom ? '/showroom.html' : ($is_articles ? '/articulos.html' : ($is_portfolio ? '/portafolio.html' : '/index.html')));

if (!file_exists($html_file)) {
    status_header(500);
    echo 'Studio Le Chevallier: template file not found.';
    exit;
}

if ($is_articles || $is_portfolio || $is_showroom || $is_project) {
    status_header(200);
}

$html = file_get_contents($html_file);

$css_ver      = file_exists($theme_dir . '/styles.css') ? filemtime($theme_dir . '/styles.css') : '1';
$data_ver     = file_exists($theme_dir . '/projects-data.js') ? filemtime($theme_dir . '/projects-data.js') : '1';
$articles_ver = file_exists($theme_dir . '/articles-data.js') ? filemtime($theme_dir . '/articles-data.js') : '1';
$art_js_ver   = file_exists($theme_dir . '/articulos.js') ? filemtime($theme_dir . '/articulos.js') : '1';
$port_js_ver  = file_exists($theme_dir . '/portafolio.js') ? filemtime($theme_dir . '/portafolio.js') : '1';
$app_ver      = file_exists($theme_dir . '/app.js') ? filemtime($theme_dir . '/app.js') : '1';
$tr_ver       = file_exists($theme_dir . '/translate-widget.js') ? filemtime($theme_dir . '/translate-widget.js') : '1';
$cam_ver      = file_exists($theme_dir . '/centinel-cameos.js') ? filemtime($theme_dir . '/centinel-cameos.js') : '1';
$atm_ver      = file_exists($theme_dir . '/studio-atmosphere.js') ? filemtime($theme_dir . '/studio-atmosphere.js') : '1';
$sr_css_ver   = file_exists($theme_dir . '/showroom/showroom.css') ? filemtime($theme_dir . '/showroom/showroom.css') : '1';
$sr_js_ver    = file_exists($theme_dir . '/showroom/main.js') ? filemtime($theme_dir . '/showroom/main.js') : '1';
$cv_ver       = file_exists($theme_dir . '/assets/cv/Raoul-Le-Chevallier-CV.pdf') ? filemtime($theme_dir . '/assets/cv/Raoul-Le-Chevallier-CV.pdf') : '1';

$slc_config = wp_json_encode([
    'assetBase'    => $theme_uri,
    'homeUrl'      => $home_url,
    'portfolioUrl' => $home_url . 'portafolio/',
    'showroomUrl'  => $home_url . 'showroom/',
    'contactUrl'   => esc_url_raw(rest_url('slc/v1/contact')),
    'statsUrl'     => esc_url_raw(rest_url('slc/v1/stats')),
    'cvUrl'        => esc_url_raw($theme_uri . 'assets/cv/Raoul-Le-Chevallier-CV.pdf?v=' . $cv_ver),
]);

$config_script = '<script>window.SLC_CONFIG = ' . $slc_config . ';</script>' . "\n</head>";

$replacements = [
    '</head>'                 => $config_script,
    'href="styles.css"'       => 'href="' . esc_url($theme_uri . 'styles.css?v=' . $css_ver) . '"',
    'href="showroom/showroom.css"' => 'href="' . esc_url($theme_uri . 'showroom/showroom.css?v=' . $sr_css_ver) . '"',
    'href="assets/cv/Raoul-Le-Chevallier-CV.pdf"' => 'href="' . esc_url($theme_uri . 'assets/cv/Raoul-Le-Chevallier-CV.pdf?v=' . $cv_ver) . '"',
    'href="assets/'           => 'href="' . esc_url($theme_uri . 'assets/'),
    'content="assets/'        => 'content="' . esc_url($theme_uri . 'assets/'),
    'poster="assets/'         => 'poster="' . esc_url($theme_uri . 'assets/'),
    'src="assets/'            => 'src="' . esc_url($theme_uri . 'assets/'),
    'href="articulos.html"'   => 'href="' . esc_url($home_url . 'articulos/') . '"',
    'href="portafolio.html"'  => 'href="' . esc_url($home_url . 'portafolio/') . '"',
    'href="showroom.html"'    => 'href="' . esc_url($home_url . 'showroom/') . '"',
    'src="showroom.html"'     => 'src="' . esc_url($home_url . 'showroom/') . '"',
    'href="index.html#'       => 'href="' . esc_url($home_url) . '#',
    'href="index.html"'       => 'href="' . esc_url($home_url) . '"',
    '<script src="projects-data.js"></script>'    => '<script src="' . esc_url($theme_uri . 'projects-data.js?v=' . $data_ver) . '"></script>',
    '<script src="articles-data.js"></script>'    => '<script src="' . esc_url($theme_uri . 'articles-data.js?v=' . $articles_ver) . '"></script>',
    '<script src="articulos.js"></script>'        => '<script src="' . esc_url($theme_uri . 'articulos.js?v=' . $art_js_ver) . '"></script>',
    '<script src="portafolio.js"></script>'       => '<script src="' . esc_url($theme_uri . 'portafolio.js?v=' . $port_js_ver) . '"></script>',
    '<script src="app.js"></script>'              => '<script src="' . esc_url($theme_uri . 'app.js?v=' . $app_ver) . '"></script>',
    '<script src="translate-widget.js"></script>'  => '<script src="' . esc_url($theme_uri . 'translate-widget.js?v=' . $tr_ver) . '"></script>',
    '<script src="centinel-cameos.js"></script>'   => '<script src="' . esc_url($theme_uri . 'centinel-cameos.js?v=' . $cam_ver) . '"></script>',
    '<script src="studio-atmosphere.js"></script>' => '<script src="' . esc_url($theme_uri . 'studio-atmosphere.js?v=' . $atm_ver) . '"></script>',
    '<script type="module" src="showroom/main.js"></script>' => '<script type="module" src="' . esc_url($theme_uri . 'showroom/main.js?v=' . $sr_js_ver) . '"></script>',
];

$html = str_replace(array_keys($replacements), array_values($replacements), $html);

/**
 * Dynamic Open Graph, Twitter Card & <title> previews when sharing a specific project
 * (/proyecto/<id>/ or /?proyecto=<id>) or a specific article (/articulos/<slug>/ or /articulos/?nota=<slug>).
 * Uses locally hosted 1200x630 JPEG thumbnails (< 240 KB) in assets/og/ for 100% WhatsApp/Meta compatibility.
 */
$dynamic_meta = null;

$req_proj = '';
if (!$is_articles) {
    if (preg_match('#^proyecto/([^/]+)$#', $req_path, $pm)) {
        $req_proj = sanitize_key(rawurldecode($pm[1]));
    } elseif (!empty($_GET['proyecto'])) {
        $req_proj = sanitize_key(wp_unslash($_GET['proyecto']));
    }
}

$req_nota = '';
if ($is_articles) {
    if (preg_match('#^articulos/([^/]+)$#', $req_path, $am)) {
        $req_nota = strtolower(sanitize_text_field(rawurldecode($am[1])));
    } elseif (!empty($_GET['nota'])) {
        $req_nota = strtolower(sanitize_text_field(wp_unslash($_GET['nota'])));
    }
}

$resolve_og_image = static function ($local_rel_og, $fallback_img) use ($theme_dir, $theme_uri) {
    $default_rel = 'assets/og/banner-showcase.jpg';
    if ($local_rel_og !== '' && file_exists($theme_dir . '/' . $local_rel_og)) {
        $path = $theme_dir . '/' . $local_rel_og;
        $dims = @getimagesize($path);
        return [
            'url'    => $theme_uri . $local_rel_og,
            'type'   => 'image/jpeg',
            'width'  => is_array($dims) ? intval($dims[0]) : 1200,
            'height' => is_array($dims) ? intval($dims[1]) : 630,
        ];
    }
    if ($fallback_img !== '' && preg_match('#^https?://#i', $fallback_img)) {
        $mime = preg_match('/\.png(\?|$)/i', $fallback_img) ? 'image/png' : 'image/jpeg';
        return [
            'url'    => $fallback_img,
            'type'   => $mime,
            'width'  => 1200,
            'height' => 630,
        ];
    }
    $def_path = $theme_dir . '/' . $default_rel;
    $dims = file_exists($def_path) ? @getimagesize($def_path) : false;
    return [
        'url'    => $theme_uri . $default_rel,
        'type'   => 'image/jpeg',
        'width'  => is_array($dims) ? intval($dims[0]) : 1200,
        'height' => is_array($dims) ? intval($dims[1]) : 630,
    ];
};

if (!$is_articles && $req_proj !== '') {
    $proj_file = $theme_dir . '/projects-data.js';
    if (file_exists($proj_file)) {
        $raw_proj = (string) file_get_contents($proj_file);
        $pattern  = '/^\s*\{\s*\r?\n\s*id:\s*"' . preg_quote($req_proj, '/') . '"(.*?)(?=^\s*\{\s*\r?\n\s*id:\s*"|\z)/ms';
        if (preg_match($pattern, $raw_proj, $m)) {
            $blk = $m[1];
            $decode_js_str = static function ($s) {
                $decoded = json_decode('"' . $s . '"');
                return is_string($decoded) ? $decoded : $s;
            };
            $p_title = preg_match('/\btitle:\s*"((?:[^"\\\\]|\\\\.)*)"/', $blk, $tm) ? $decode_js_str($tm[1]) : '';
            $p_img   = preg_match('/\bimage:\s*"((?:[^"\\\\]|\\\\.)*)"/', $blk, $im) ? $decode_js_str($im[1]) : '';
            $p_exc   = preg_match('/\bexcerpt:\s*"((?:[^"\\\\]|\\\\.)*)"/', $blk, $em) ? $decode_js_str($em[1]) : '';
            $p_role  = preg_match('/\brole:\s*"((?:[^"\\\\]|\\\\.)*)"/', $blk, $rm) ? $decode_js_str($rm[1]) : '';

            if ($p_title !== '') {
                $og_img_info = $resolve_og_image('assets/og/projects/' . $req_proj . '.jpg', $p_img);
                $desc_text = $p_exc !== ''
                    ? $p_exc
                    : ($p_role !== '' ? $p_role . ' — Studio Le Chevallier' : 'Proyecto del portafolio de Raoul Bernard Le Chevallier Jiménez.');
                $dynamic_meta = [
                    'type'   => 'website',
                    'title'  => $p_title . ' — Studio Le Chevallier | Raoul Le Chevallier',
                    'desc'   => $desc_text,
                    'url'    => $home_url . 'proyecto/' . rawurlencode($req_proj) . '/',
                    'image'  => $og_img_info['url'],
                    'imgType'=> $og_img_info['type'],
                    'width'  => $og_img_info['width'],
                    'height' => $og_img_info['height'],
                    'alt'    => $p_title . ' — Studio Le Chevallier',
                ];
            }
        }
    }
} elseif ($is_articles && $req_nota !== '') {
    $art_file = $theme_dir . '/articles-data.js';
    if (file_exists($art_file)) {
        $raw_art = (string) file_get_contents($art_file);
        $marker = strpos($raw_art, 'window.STUDIO_ARTICLES');
        $pos = $marker !== false ? strpos($raw_art, '[', $marker) : false;
        if ($pos !== false) {
            $decoded_art = json_decode(rtrim(substr($raw_art, $pos), "; \r\n\t"), true);
            if (is_array($decoded_art)) {
                foreach ($decoded_art as $art) {
                    $aid   = strtolower((string) ($art['id'] ?? ''));
                    $aslug = strtolower((string) ($art['slug'] ?? ''));
                    if ($req_nota === $aid || $req_nota === $aslug) {
                        $a_title = (string) ($art['title'] ?? '');
                        $a_exc   = (string) ($art['excerpt'] ?? '');
                        $a_img   = (string) ($art['image'] ?? '');
                        $a_key   = !empty($art['slug']) ? (string) $art['slug'] : (string) $art['id'];
                        if ($a_title !== '') {
                            $og_img_info = $resolve_og_image('assets/og/articles/' . $aid . '.jpg', $a_img);
                            $dynamic_meta = [
                                'type'   => 'article',
                                'title'  => $a_title . ' — Raoul Le Chevallier | Studio Le Chevallier',
                                'desc'   => $a_exc !== '' ? $a_exc : 'Columna de Raoul Bernard Le Chevallier Jiménez en Studio Le Chevallier.',
                                'url'    => $home_url . 'articulos/' . rawurlencode($a_key) . '/',
                                'image'  => $og_img_info['url'],
                                'imgType'=> $og_img_info['type'],
                                'width'  => $og_img_info['width'],
                                'height' => $og_img_info['height'],
                                'alt'    => $a_title,
                            ];
                        }
                        break;
                    }
                }
            }
        }
    }
}

if (is_array($dynamic_meta)) {
    $e_title = esc_html($dynamic_meta['title']);
    $a_title = esc_attr($dynamic_meta['title']);
    $a_desc  = esc_attr($dynamic_meta['desc']);
    $a_url   = esc_url($dynamic_meta['url']);
    $a_img   = esc_url($dynamic_meta['image']);
    $a_type_img = esc_attr($dynamic_meta['imgType']);
    $a_w     = intval($dynamic_meta['width']);
    $a_h     = intval($dynamic_meta['height']);
    $a_alt   = esc_attr($dynamic_meta['alt']);
    $a_type  = esc_attr($dynamic_meta['type']);

    $meta_patterns = [
        '/<title>.*?<\/title>/is'                                => '<title>' . $e_title . '</title>',
        '/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i' => '<meta name="description" content="' . $a_desc . '" />',
        '/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i'       => '<link rel="canonical" href="' . $a_url . '" />',
        '/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i' => '<meta property="og:type" content="' . $a_type . '" />',
        '/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i'  => '<meta property="og:url" content="' . $a_url . '" />',
        '/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i' => '<meta property="og:title" content="' . $a_title . '" />',
        '/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i' => '<meta property="og:description" content="' . $a_desc . '" />',
        '/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i' => '<meta property="og:image" content="' . $a_img . '" />',
        '/<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/i' => '<meta property="og:image:secure_url" content="' . $a_img . '" />',
        '/<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/i' => '<meta property="og:image:type" content="' . $a_type_img . '" />',
        '/<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/i' => '<meta property="og:image:width" content="' . $a_w . '" />',
        '/<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/i' => '<meta property="og:image:height" content="' . $a_h . '" />',
        '/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i' => '<meta property="og:image:alt" content="' . $a_alt . '" />',
        '/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i' => '<meta name="twitter:title" content="' . $a_title . '" />',
        '/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i' => '<meta name="twitter:description" content="' . $a_desc . '" />',
        '/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i' => '<meta name="twitter:image" content="' . $a_img . '" />',
    ];

    foreach ($meta_patterns as $regex => $replacement_tag) {
        $html = preg_replace_callback($regex, static function () use ($replacement_tag) {
            return $replacement_tag;
        }, $html, 1);
    }
}

echo $html;
