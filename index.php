<?php
/**
 * Studio Le Chevallier — Main Theme Template
 * Renders index.html pixel-perfect inside WordPress with cache-busted asset URLs.
 */

if (!defined('ABSPATH')) {
    exit;
}

$theme_dir = get_template_directory();
$theme_uri = trailingslashit(get_template_directory_uri());
$html_file = $theme_dir . '/index.html';

if (!file_exists($html_file)) {
    status_header(500);
    echo 'Studio Le Chevallier: index.html not found.';
    exit;
}

$html = file_get_contents($html_file);

$css_ver      = file_exists($theme_dir . '/styles.css') ? filemtime($theme_dir . '/styles.css') : '1';
$data_ver     = file_exists($theme_dir . '/projects-data.js') ? filemtime($theme_dir . '/projects-data.js') : '1';
$articles_ver = file_exists($theme_dir . '/articles-data.js') ? filemtime($theme_dir . '/articles-data.js') : '1';
$app_ver      = file_exists($theme_dir . '/app.js') ? filemtime($theme_dir . '/app.js') : '1';

$slc_config = wp_json_encode([
    'assetBase'  => $theme_uri,
    'contactUrl' => esc_url_raw(rest_url('slc/v1/contact')),
]);

$config_script = '<script>window.SLC_CONFIG = ' . $slc_config . ';</script>' . "\n  ";

$replacements = [
    'href="styles.css"'       => 'href="' . esc_url($theme_uri . 'styles.css?v=' . $css_ver) . '"',
    'src="assets/'            => 'src="' . esc_url($theme_uri . 'assets/'),
    '<script src="projects-data.js"></script>' => $config_script . '<script src="' . esc_url($theme_uri . 'projects-data.js?v=' . $data_ver) . '"></script>',
    '<script src="articles-data.js"></script>' => '<script src="' . esc_url($theme_uri . 'articles-data.js?v=' . $articles_ver) . '"></script>',
    '<script src="app.js"></script>'           => '<script src="' . esc_url($theme_uri . 'app.js?v=' . $app_ver) . '"></script>',
];

echo str_replace(array_keys($replacements), array_values($replacements), $html);
