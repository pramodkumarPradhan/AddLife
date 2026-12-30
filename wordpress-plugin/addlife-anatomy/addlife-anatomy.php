<?php
/**
 * Plugin Name:       Addlife Interactive Anatomy
 * Description:       Interactive 9-region human skeleton explorer with admin-editable joint guides for Elementor ([addlife_anatomy]).
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            Addlife Physiotherapy
 * Text Domain:       addlife-anatomy
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ADDLIFE_ANATOMY_VERSION', '1.0.0' );
define( 'ADDLIFE_ANATOMY_PATH', plugin_dir_path( __FILE__ ) );
define( 'ADDLIFE_ANATOMY_URL', plugin_dir_url( __FILE__ ) );

require_once ADDLIFE_ANATOMY_PATH . 'includes/class-addlife-defaults.php';
require_once ADDLIFE_ANATOMY_PATH . 'includes/class-addlife-admin.php';
require_once ADDLIFE_ANATOMY_PATH . 'includes/class-addlife-shortcode.php';

/**
 * Seed default options on activation without overwriting existing edits.
 */
function addlife_anatomy_activate() {
	if ( false === get_option( 'addlife_anatomy_settings' ) ) {
		add_option( 'addlife_anatomy_settings', Addlife_Anatomy_Defaults::get_settings() );
	}
	if ( false === get_option( 'addlife_anatomy_regions' ) ) {
		add_option( 'addlife_anatomy_regions', Addlife_Anatomy_Defaults::get_regions() );
	}
}
register_activation_hook( __FILE__, 'addlife_anatomy_activate' );

/**
 * Register frontend styles and scripts (enqueued only where [addlife_anatomy] is rendered).
 */
function addlife_anatomy_register_assets() {
	wp_register_style(
		'addlife-anatomy-fonts',
		'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
		array(),
		null
	);

	wp_register_style(
		'addlife-anatomy',
		ADDLIFE_ANATOMY_URL . 'assets/css/addlife-anatomy.css',
		array( 'addlife-anatomy-fonts' ),
		ADDLIFE_ANATOMY_VERSION
	);

	wp_register_script(
		'addlife-anatomy',
		ADDLIFE_ANATOMY_URL . 'assets/js/addlife-anatomy.js',
		array(),
		ADDLIFE_ANATOMY_VERSION,
		true
	);
}
add_action( 'wp_enqueue_scripts', 'addlife_anatomy_register_assets' );

new Addlife_Anatomy_Admin();
new Addlife_Anatomy_Shortcode();
