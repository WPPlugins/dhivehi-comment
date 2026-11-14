<?php
/*
 * Plugin Name:       Rifee Dhivehi Comment
 * Plugin URI:        https://rifee.dev/wordpress/plugins
 * Description:       Type Dhivehi comments using a phonetic keyboard and a locally hosted font.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            Adam Rifau
 * Author URI:        https://rifee.dev
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       rifee-dhivehi-comment
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'RIFEE_DHIVEHI_COMMENT_VERSION', '1.0.0' );
define( 'RIFEE_DHIVEHI_COMMENT_URL', plugin_dir_url( __FILE__ ) );

/**
 * Load the font on singular pages with comments and the keyboard when comments are open.
 */
function rifee_dhivehi_comment_enqueue_assets() {
	if ( ! is_singular() ) {
		return;
	}

	if ( comments_open() || get_comments_number() ) {
		wp_enqueue_style(
			'rifee_dhivehi_comment_font',
			RIFEE_DHIVEHI_COMMENT_URL . 'assets/css/style.css',
			array(),
			RIFEE_DHIVEHI_COMMENT_VERSION
		);
	}

	if ( comments_open() ) {
		wp_enqueue_script(
			'rifee_dhivehi_comment_typing',
			RIFEE_DHIVEHI_COMMENT_URL . 'assets/js/thaana-typing.js',
			array(),
			RIFEE_DHIVEHI_COMMENT_VERSION,
			true
		);
	}
}
add_action( 'wp_enqueue_scripts', 'rifee_dhivehi_comment_enqueue_assets' );