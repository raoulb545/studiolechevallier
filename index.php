<?php
/**
 * Studio Le Chevallier — Main Theme Template
 * Renders index.html (homepage) or articulos.html (/articulos/) cleanly inside WordPress.
 */

if (!defined('ABSPATH')) {
    exit;
}

$theme_dir = get_template_directory();
$theme_uri = trailingslashit(get_template_directory_uri());
$home_url  = trailingslashit(home_url('/'));
$is_articles = function_exists('slc_is_articles_route') && slc_is_articles_route();

$html_file = $theme_dir . ($is_articles ? '/articulos.html' : '/index.html');

if (!file_exists($html_file)) {
    status_header(500);
    echo 'Studio Le Chevallier: template file not found.';
    exit;
}

if ($is_articles) {
    status_header(200);
}

$html = file_get_contents($html_file);

$css_ver      = file_exists($theme_dir . '/styles.css') ? filemtime($theme_dir . '/styles.css') : '1';
$data_ver     = file_exists($theme_dir . '/projects-data.js') ? filemtime($theme_dir . '/projects-data.js') : '1';
$articles_ver = file_exists($theme_dir . '/articles-data.js') ? filemtime($theme_dir . '/articles-data.js') : '1';
$art_js_ver   = file_exists($theme_dir . '/articulos.js') ? filemtime($theme_dir . '/articulos.js') : '1';
$app_ver      = file_exists($theme_dir . '/app.js') ? filemtime($theme_dir . '/app.js') : '1';
$cv_ver       = file_exists($theme_dir . '/assets/cv/Raoul-Le-Chevallier-CV.pdf') ? filemtime($theme_dir . '/assets/cv/Raoul-Le-Chevallier-CV.pdf') : '1';

$slc_config = wp_json_encode([
    'assetBase'  => $theme_uri,
    'contactUrl' => esc_url_raw(rest_url('slc/v1/contact')),
    'statsUrl'   => esc_url_raw(rest_url('slc/v1/stats')),
    'cvUrl'      => esc_url_raw($theme_uri . 'assets/cv/Raoul-Le-Chevallier-CV.pdf?v=' . $cv_ver),
]);

$config_script = '<script>window.SLC_CONFIG = ' . $slc_config . ';</script>' . "\n</head>";

$replacements = [
    '</head>'                 => $config_script,
    'href="styles.css"'       => 'href="' . esc_url($theme_uri . 'styles.css?v=' . $css_ver) . '"',
    'href="assets/cv/Raoul-Le-Chevallier-CV.pdf"' => 'href="' . esc_url($theme_uri . 'assets/cv/Raoul-Le-Chevallier-CV.pdf?v=' . $cv_ver) . '"',
    'href="assets/'           => 'href="' . esc_url($theme_uri . 'assets/'),
    'content="assets/'        => 'content="' . esc_url($theme_uri . 'assets/'),
    'poster="assets/'         => 'poster="' . esc_url($theme_uri . 'assets/'),
    'src="assets/'            => 'src="' . esc_url($theme_uri . 'assets/'),
    'href="articulos.html"'   => 'href="' . esc_url($home_url . 'articulos/') . '"',
    'href="index.html#'       => 'href="' . esc_url($home_url) . '#',
    'href="index.html"'       => 'href="' . esc_url($home_url) . '"',
    '<script src="projects-data.js"></script>' => '<script src="' . esc_url($theme_uri . 'projects-data.js?v=' . $data_ver) . '"></script>',
    '<script src="articles-data.js"></script>' => '<script src="' . esc_url($theme_uri . 'articles-data.js?v=' . $articles_ver) . '"></script>',
    '<script src="articulos.js"></script>'     => '<script src="' . esc_url($theme_uri . 'articulos.js?v=' . $art_js_ver) . '"></script>',
    '<script src="app.js"></script>'           => '<script src="' . esc_url($theme_uri . 'app.js?v=' . $app_ver) . '"></script>',
];

echo str_replace(array_keys($replacements), array_values($replacements), $html);
