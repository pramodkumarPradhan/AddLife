<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Addlife_Anatomy_Admin {

	private $page_hook = '';

	public function __construct() {
		add_action( 'admin_menu', array( $this, 'register_menu' ) );
		add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_admin_assets' ) );
		add_action( 'admin_post_addlife_anatomy_save', array( $this, 'handle_save' ) );
		add_action( 'admin_post_addlife_anatomy_reset', array( $this, 'handle_reset' ) );
	}

	public function register_menu() {
		$this->page_hook = add_menu_page(
			__( 'Addlife Anatomy', 'addlife-anatomy' ),
			__( 'Addlife Anatomy', 'addlife-anatomy' ),
			'manage_options',
			'addlife-anatomy',
			array( $this, 'render_admin_page' ),
			'dashicons-universal-access-alt',
			30
		);
	}

	public function enqueue_admin_assets( $hook_suffix ) {
		if ( $hook_suffix !== $this->page_hook ) {
			return;
		}

		wp_enqueue_media();
		wp_enqueue_style(
			'addlife-anatomy-admin',
			ADDLIFE_ANATOMY_URL . 'assets/css/addlife-admin.css',
			array(),
			ADDLIFE_ANATOMY_VERSION
		);
		wp_enqueue_script(
			'addlife-anatomy-admin',
			ADDLIFE_ANATOMY_URL . 'assets/js/addlife-admin.js',
			array( 'jquery' ),
			ADDLIFE_ANATOMY_VERSION,
			true
		);
	}

	public function handle_save() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have permission to edit these settings.', 'addlife-anatomy' ) );
		}

		check_admin_referer( 'addlife_anatomy_save', 'addlife_anatomy_nonce' );

		$raw_settings = isset( $_POST['settings'] ) && is_array( $_POST['settings'] ) ? wp_unslash( $_POST['settings'] ) : array();
		$defaults     = Addlife_Anatomy_Defaults::get_settings();
		$regions_def  = Addlife_Anatomy_Defaults::get_regions();

		$clean_settings = array(
			'eyebrow'                  => sanitize_text_field( $raw_settings['eyebrow'] ?? $defaults['eyebrow'] ),
			'heading'                  => sanitize_text_field( $raw_settings['heading'] ?? $defaults['heading'] ),
			'heading_italic'           => sanitize_text_field( $raw_settings['heading_italic'] ?? $defaults['heading_italic'] ),
			'heading_suffix'           => sanitize_text_field( $raw_settings['heading_suffix'] ?? $defaults['heading_suffix'] ),
			'subtitle'                 => sanitize_textarea_field( $raw_settings['subtitle'] ?? $defaults['subtitle'] ),
			'primary_cta_label'        => sanitize_text_field( $raw_settings['primary_cta_label'] ?? $defaults['primary_cta_label'] ),
			'booking_url'              => sanitize_text_field( $raw_settings['booking_url'] ?? $defaults['booking_url'] ),
			'secondary_cta_label'      => sanitize_text_field( $raw_settings['secondary_cta_label'] ?? $defaults['secondary_cta_label'] ),
			'secondary_url'            => sanitize_text_field( $raw_settings['secondary_url'] ?? $defaults['secondary_url'] ),
			'default_region'           => array_key_exists( $raw_settings['default_region'] ?? '', $regions_def )
				? sanitize_key( $raw_settings['default_region'] )
				: $defaults['default_region'],
			'skeleton_image'           => esc_url_raw( $raw_settings['skeleton_image'] ?? $defaults['skeleton_image'] ),
			'skeleton_alt'             => sanitize_text_field( $raw_settings['skeleton_alt'] ?? $defaults['skeleton_alt'] ),
			'stage_badge'              => sanitize_text_field( $raw_settings['stage_badge'] ?? $defaults['stage_badge'] ),
			'stage_hint'               => sanitize_text_field( $raw_settings['stage_hint'] ?? $defaults['stage_hint'] ),
			'trust_items'              => sanitize_text_field( $raw_settings['trust_items'] ?? $defaults['trust_items'] ),
			'body_field_selector'      => sanitize_text_field( $raw_settings['body_field_selector'] ?? $defaults['body_field_selector'] ),
			'treatment_field_selector' => sanitize_text_field( $raw_settings['treatment_field_selector'] ?? $defaults['treatment_field_selector'] ),
		);

		$raw_regions   = isset( $_POST['regions'] ) && is_array( $_POST['regions'] ) ? wp_unslash( $_POST['regions'] ) : array();
		$clean_regions = array();

		foreach ( $regions_def as $key => $reg_default ) {
			$item = isset( $raw_regions[ $key ] ) && is_array( $raw_regions[ $key ] ) ? $raw_regions[ $key ] : array();

			$top  = isset( $item['hotspot_top'] ) ? floatval( $item['hotspot_top'] ) : $reg_default['hotspot_top'];
			$left = isset( $item['hotspot_left'] ) ? floatval( $item['hotspot_left'] ) : $reg_default['hotspot_left'];

			$clean_regions[ $key ] = array(
				'id'                => $key,
				'code'              => sanitize_text_field( $item['code'] ?? $reg_default['code'] ),
				'name'              => sanitize_text_field( $item['name'] ?? $reg_default['name'] ),
				'image'             => esc_url_raw( $item['image'] ?? $reg_default['image'] ),
				'image_alt'         => sanitize_text_field( $item['image_alt'] ?? $reg_default['image_alt'] ),
				'booking_value'     => sanitize_text_field( $item['booking_value'] ?? $reg_default['booking_value'] ),
				'booking_treatment' => sanitize_text_field( $item['booking_treatment'] ?? $reg_default['booking_treatment'] ),
				'session_time'      => sanitize_text_field( $item['session_time'] ?? $reg_default['session_time'] ),
				'focus'             => sanitize_text_field( $item['focus'] ?? $reg_default['focus'] ),
				'hotspot_top'       => max( 5.0, min( 95.0, round( $top, 1 ) ) ),
				'hotspot_left'      => max( 5.0, min( 95.0, round( $left, 1 ) ) ),
				'conditions'        => sanitize_text_field( $item['conditions'] ?? $reg_default['conditions'] ),
				'treatments'        => sanitize_text_field( $item['treatments'] ?? $reg_default['treatments'] ),
				'description'       => sanitize_textarea_field( $item['description'] ?? $reg_default['description'] ),
			);
		}

		update_option( 'addlife_anatomy_settings', $clean_settings );
		update_option( 'addlife_anatomy_regions', $clean_regions );

		wp_safe_redirect(
			add_query_arg(
				array(
					'page'    => 'addlife-anatomy',
					'updated' => '1',
				),
				admin_url( 'admin.php' )
			)
		);
		exit;
	}

	public function handle_reset() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You do not have permission to reset these settings.', 'addlife-anatomy' ) );
		}

		check_admin_referer( 'addlife_anatomy_reset', 'addlife_anatomy_reset_nonce' );

		update_option( 'addlife_anatomy_settings', Addlife_Anatomy_Defaults::get_settings() );
		update_option( 'addlife_anatomy_regions', Addlife_Anatomy_Defaults::get_regions() );

		wp_safe_redirect(
			add_query_arg(
				array(
					'page'  => 'addlife-anatomy',
					'reset' => '1',
				),
				admin_url( 'admin.php' )
			)
		);
		exit;
	}

	public function render_admin_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}

		$settings = Addlife_Anatomy_Defaults::get_saved_settings();
		$regions  = Addlife_Anatomy_Defaults::get_saved_regions();
		?>
		<div class="wrap al-admin-wrap">
			<div class="al-admin-header">
				<div>
					<h1><?php esc_html_e( 'Addlife Interactive Anatomy', 'addlife-anatomy' ); ?></h1>
					<p><?php esc_html_e( 'Edit the skeleton section text, images, and 9 body region guides. Place the shortcode in any Elementor Shortcode widget:', 'addlife-anatomy' ); ?>
						<code>[addlife_anatomy]</code>
					</p>
				</div>
			</div>

			<?php if ( isset( $_GET['updated'] ) ) : ?>
				<div class="notice notice-success is-dismissible"><p><?php esc_html_e( 'Anatomy settings and regions saved.', 'addlife-anatomy' ); ?></p></div>
			<?php elseif ( isset( $_GET['reset'] ) ) : ?>
				<div class="notice notice-info is-dismissible"><p><?php esc_html_e( 'Restored default skeleton settings and 9 body regions.', 'addlife-anatomy' ); ?></p></div>
			<?php endif; ?>

			<div class="notice notice-warning">
				<p>
					<strong><?php esc_html_e( 'Clinical Review Reminder:', 'addlife-anatomy' ); ?></strong>
					<?php esc_html_e( 'Items marked [TO CONFIRM] contain placeholder draft wording and typical session durations. Have the clinic lead review and remove [TO CONFIRM] tags on your staging site before pushing live.', 'addlife-anatomy' ); ?>
				</p>
			</div>

			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
				<input type="hidden" name="action" value="addlife_anatomy_save" />
				<?php wp_nonce_field( 'addlife_anatomy_save', 'addlife_anatomy_nonce' ); ?>

				<!-- General Section & Form Wiring -->
				<div class="al-admin-card">
					<h2><?php esc_html_e( '1. Hero Copy, Skeleton Image & Booking Form Link', 'addlife-anatomy' ); ?></h2>
					<div class="al-admin-grid-2">
						<div class="al-admin-field">
							<label for="al-eyebrow"><?php esc_html_e( 'Eyebrow Label', 'addlife-anatomy' ); ?></label>
							<input id="al-eyebrow" type="text" name="settings[eyebrow]" value="<?php echo esc_attr( $settings['eyebrow'] ); ?>" />
						</div>

						<div class="al-admin-field">
							<label for="al-default-region"><?php esc_html_e( 'Default Selected Region', 'addlife-anatomy' ); ?></label>
							<select id="al-default-region" name="settings[default_region]">
								<?php foreach ( $regions as $key => $reg ) : ?>
									<option value="<?php echo esc_attr( $key ); ?>" <?php selected( $settings['default_region'], $key ); ?>>
										<?php echo esc_html( $reg['name'] ); ?>
									</option>
								<?php endforeach; ?>
							</select>
						</div>

						<div class="al-admin-field">
							<label for="al-heading"><?php esc_html_e( 'Headline (Part 1)', 'addlife-anatomy' ); ?></label>
							<input id="al-heading" type="text" name="settings[heading]" value="<?php echo esc_attr( $settings['heading'] ); ?>" />
						</div>

						<div class="al-admin-field al-admin-split">
							<div>
								<label for="al-heading-italic"><?php esc_html_e( 'Italic Highlight', 'addlife-anatomy' ); ?></label>
								<input id="al-heading-italic" type="text" name="settings[heading_italic]" value="<?php echo esc_attr( $settings['heading_italic'] ); ?>" />
							</div>
							<div>
								<label for="al-heading-suffix"><?php esc_html_e( 'Headline End', 'addlife-anatomy' ); ?></label>
								<input id="al-heading-suffix" type="text" name="settings[heading_suffix]" value="<?php echo esc_attr( $settings['heading_suffix'] ); ?>" />
							</div>
						</div>

						<div class="al-admin-field al-admin-span-2">
							<label for="al-subtitle"><?php esc_html_e( 'Intro Subtitle', 'addlife-anatomy' ); ?></label>
							<textarea id="al-subtitle" name="settings[subtitle]" rows="2"><?php echo esc_textarea( $settings['subtitle'] ); ?></textarea>
						</div>

						<div class="al-admin-field">
							<label for="al-primary-cta"><?php esc_html_e( 'Primary Button Text', 'addlife-anatomy' ); ?></label>
							<input id="al-primary-cta" type="text" name="settings[primary_cta_label]" value="<?php echo esc_attr( $settings['primary_cta_label'] ); ?>" />
						</div>

						<div class="al-admin-field">
							<label for="al-booking-url"><?php esc_html_e( 'Booking Section Anchor or Page URL', 'addlife-anatomy' ); ?></label>
							<input id="al-booking-url" type="text" name="settings[booking_url]" value="<?php echo esc_attr( $settings['booking_url'] ); ?>" placeholder="#appointment or /book-visit/" />
						</div>

						<div class="al-admin-field">
							<label for="al-secondary-cta"><?php esc_html_e( 'Secondary Button Text', 'addlife-anatomy' ); ?></label>
							<input id="al-secondary-cta" type="text" name="settings[secondary_cta_label]" value="<?php echo esc_attr( $settings['secondary_cta_label'] ); ?>" />
						</div>

						<div class="al-admin-field">
							<label for="al-secondary-url"><?php esc_html_e( 'Treatments Section Anchor or Page URL', 'addlife-anatomy' ); ?></label>
							<input id="al-secondary-url" type="text" name="settings[secondary_url]" value="<?php echo esc_attr( $settings['secondary_url'] ); ?>" />
						</div>

						<div class="al-admin-field al-admin-span-2">
							<label for="al-trust-items"><?php esc_html_e( 'Trust Strip Items (comma-separated, leave blank to hide)', 'addlife-anatomy' ); ?></label>
							<input id="al-trust-items" type="text" name="settings[trust_items]" value="<?php echo esc_attr( $settings['trust_items'] ); ?>" />
						</div>

						<div class="al-admin-field">
							<label for="al-stage-badge"><?php esc_html_e( 'Skeleton Badge Text', 'addlife-anatomy' ); ?></label>
							<input id="al-stage-badge" type="text" name="settings[stage_badge]" value="<?php echo esc_attr( $settings['stage_badge'] ); ?>" />
						</div>

						<div class="al-admin-field">
							<label for="al-stage-hint"><?php esc_html_e( 'Skeleton Footer Hint', 'addlife-anatomy' ); ?></label>
							<input id="al-stage-hint" type="text" name="settings[stage_hint]" value="<?php echo esc_attr( $settings['stage_hint'] ); ?>" />
						</div>

						<div class="al-admin-field al-admin-span-2">
							<label><?php esc_html_e( 'Main Skeleton Diagram Image', 'addlife-anatomy' ); ?></label>
							<div class="al-media-picker">
								<img src="<?php echo esc_url( $settings['skeleton_image'] ); ?>" alt="" class="al-media-preview al-media-preview-tall" />
								<div class="al-media-controls">
									<input type="url" name="settings[skeleton_image]" class="al-media-url" value="<?php echo esc_url( $settings['skeleton_image'] ); ?>" />
									<input type="text" name="settings[skeleton_alt]" value="<?php echo esc_attr( $settings['skeleton_alt'] ); ?>" placeholder="Image alt text" />
									<button type="button" class="button al-upload-btn"><?php esc_html_e( 'Choose from Media Library', 'addlife-anatomy' ); ?></button>
								</div>
							</div>
						</div>

						<div class="al-admin-field">
							<label for="al-body-sel"><?php esc_html_e( 'WordPress Form Body Region Field Selector (Advanced)', 'addlife-anatomy' ); ?></label>
							<input id="al-body-sel" type="text" name="settings[body_field_selector]" value="<?php echo esc_attr( $settings['body_field_selector'] ); ?>" />
						</div>

						<div class="al-admin-field">
							<label for="al-treat-sel"><?php esc_html_e( 'WordPress Form Treatment Field Selector (Advanced)', 'addlife-anatomy' ); ?></label>
							<input id="al-treat-sel" type="text" name="settings[treatment_field_selector]" value="<?php echo esc_attr( $settings['treatment_field_selector'] ); ?>" />
						</div>
					</div>
				</div>

				<!-- 9 Body Regions -->
				<h2><?php esc_html_e( '2. Body Regions (9 Interactive Joints)', 'addlife-anatomy' ); ?></h2>
				<div class="al-regions-list">
					<?php foreach ( $regions as $key => $region ) : ?>
						<details class="al-admin-card al-region-card" <?php echo ( $key === $settings['default_region'] ) ? 'open' : ''; ?>>
							<summary class="al-region-summary">
								<span>
									<strong><?php echo esc_html( $region['name'] ); ?></strong>
									<span class="al-region-code"><?php echo esc_html( $region['code'] ); ?></span>
								</span>
								<span class="al-region-coords">
									<?php echo esc_html( sprintf( 'Hotspot: %s%% top, %s%% left', $region['hotspot_top'], $region['hotspot_left'] ) ); ?>
								</span>
							</summary>

							<div class="al-admin-grid-2 al-region-body">
								<div class="al-admin-field">
									<label><?php esc_html_e( 'Region Title', 'addlife-anatomy' ); ?></label>
									<input type="text" name="regions[<?php echo esc_attr( $key ); ?>][name]" value="<?php echo esc_attr( $region['name'] ); ?>" />
								</div>

								<div class="al-admin-field">
									<label><?php esc_html_e( 'Anatomical Code Badge', 'addlife-anatomy' ); ?></label>
									<input type="text" name="regions[<?php echo esc_attr( $key ); ?>][code]" value="<?php echo esc_attr( $region['code'] ); ?>" />
								</div>

								<div class="al-admin-field al-admin-span-2">
									<label><?php esc_html_e( 'Common Conditions (comma-separated)', 'addlife-anatomy' ); ?></label>
									<input type="text" name="regions[<?php echo esc_attr( $key ); ?>][conditions]" value="<?php echo esc_attr( $region['conditions'] ); ?>" />
								</div>

								<div class="al-admin-field al-admin-span-2">
									<label><?php esc_html_e( 'Recommended Care Headline', 'addlife-anatomy' ); ?></label>
									<input type="text" name="regions[<?php echo esc_attr( $key ); ?>][treatments]" value="<?php echo esc_attr( $region['treatments'] ); ?>" />
								</div>

								<div class="al-admin-field al-admin-span-2">
									<label><?php esc_html_e( 'Short Description', 'addlife-anatomy' ); ?></label>
									<textarea name="regions[<?php echo esc_attr( $key ); ?>][description]" rows="2"><?php echo esc_textarea( $region['description'] ); ?></textarea>
								</div>

								<div class="al-admin-field">
									<label><?php esc_html_e( 'Typical Session', 'addlife-anatomy' ); ?></label>
									<input type="text" name="regions[<?php echo esc_attr( $key ); ?>][session_time]" value="<?php echo esc_attr( $region['session_time'] ); ?>" />
								</div>

								<div class="al-admin-field">
									<label><?php esc_html_e( 'Primary Goal', 'addlife-anatomy' ); ?></label>
									<input type="text" name="regions[<?php echo esc_attr( $key ); ?>][focus]" value="<?php echo esc_attr( $region['focus'] ); ?>" />
								</div>

								<div class="al-admin-field">
									<label><?php esc_html_e( 'Booking Form Body Region Value', 'addlife-anatomy' ); ?></label>
									<input type="text" name="regions[<?php echo esc_attr( $key ); ?>][booking_value]" value="<?php echo esc_attr( $region['booking_value'] ); ?>" />
								</div>

								<div class="al-admin-field">
									<label><?php esc_html_e( 'Booking Form Treatment Value', 'addlife-anatomy' ); ?></label>
									<input type="text" name="regions[<?php echo esc_attr( $key ); ?>][booking_treatment]" value="<?php echo esc_attr( $region['booking_treatment'] ); ?>" />
								</div>

								<div class="al-admin-field al-admin-split">
									<div>
										<label><?php esc_html_e( 'Hotspot Top (%)', 'addlife-anatomy' ); ?></label>
										<input type="number" step="0.1" min="5" max="95" name="regions[<?php echo esc_attr( $key ); ?>][hotspot_top]" value="<?php echo esc_attr( $region['hotspot_top'] ); ?>" />
									</div>
									<div>
										<label><?php esc_html_e( 'Hotspot Left (%)', 'addlife-anatomy' ); ?></label>
										<input type="number" step="0.1" min="5" max="95" name="regions[<?php echo esc_attr( $key ); ?>][hotspot_left]" value="<?php echo esc_attr( $region['hotspot_left'] ); ?>" />
									</div>
								</div>

								<div class="al-admin-field al-admin-span-2">
									<label><?php esc_html_e( 'Joint Detail Photo / Illustration', 'addlife-anatomy' ); ?></label>
									<div class="al-media-picker">
										<img src="<?php echo esc_url( $region['image'] ); ?>" alt="" class="al-media-preview" />
										<div class="al-media-controls">
											<input type="url" name="regions[<?php echo esc_attr( $key ); ?>][image]" class="al-media-url" value="<?php echo esc_url( $region['image'] ); ?>" />
											<input type="text" name="regions[<?php echo esc_attr( $key ); ?>][image_alt]" value="<?php echo esc_attr( $region['image_alt'] ); ?>" placeholder="Image alt text" />
											<button type="button" class="button al-upload-btn"><?php esc_html_e( 'Choose Image', 'addlife-anatomy' ); ?></button>
										</div>
									</div>
								</div>
							</div>
						</details>
					<?php endforeach; ?>
				</div>

				<div class="al-admin-actions">
					<?php submit_button( __( 'Save All Anatomy Settings', 'addlife-anatomy' ), 'primary large', 'submit', false ); ?>
				</div>
			</form>

			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" class="al-reset-form">
				<input type="hidden" name="action" value="addlife_anatomy_reset" />
				<?php wp_nonce_field( 'addlife_anatomy_reset', 'addlife_anatomy_reset_nonce' ); ?>
				<button type="submit" class="button button-link-delete" onclick="return confirm('Reset all 9 regions and settings back to plugin defaults?');">
					<?php esc_html_e( 'Reset to Plugin Defaults', 'addlife-anatomy' ); ?>
				</button>
			</form>
		</div>
		<?php
	}
}
