<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Addlife_Anatomy_Shortcode {

	public function __construct() {
		add_shortcode( 'addlife_anatomy', array( $this, 'render' ) );
	}

	/**
	 * Render [addlife_anatomy] shortcode and enqueue assets only when used.
	 *
	 * @param array $atts Shortcode attributes.
	 * @return string
	 */
	public function render( $atts = array() ) {
		wp_enqueue_style( 'addlife-anatomy-fonts' );
		wp_enqueue_style( 'addlife-anatomy' );
		wp_enqueue_script( 'addlife-anatomy' );

		$settings = Addlife_Anatomy_Defaults::get_saved_settings();
		$regions  = Addlife_Anatomy_Defaults::get_saved_regions();

		$atts = shortcode_atts(
			array(
				'default'       => $settings['default_region'],
				'booking_url'   => $settings['booking_url'],
				'secondary_url' => $settings['secondary_url'],
			),
			$atts,
			'addlife_anatomy'
		);

		$default_key = sanitize_key( $atts['default'] );
		if ( ! isset( $regions[ $default_key ] ) ) {
			$default_key = isset( $regions['lower-back'] ) ? 'lower-back' : array_key_first( $regions );
		}

		$active      = $regions[ $default_key ];
		$booking_url = sanitize_text_field( $atts['booking_url'] );
		$second_url  = sanitize_text_field( $atts['secondary_url'] );

		// Build clean JSON payload for client-side switching.
		$client_regions = array();
		foreach ( $regions as $key => $reg ) {
			$conds = array_values(
				array_filter(
					array_map( 'trim', explode( ',', $reg['conditions'] ) )
				)
			);
			$client_regions[ $key ] = array(
				'id'               => $key,
				'code'             => $reg['code'],
				'name'             => $reg['name'],
				'image'            => esc_url_raw( $reg['image'] ),
				'imageAlt'         => $reg['image_alt'],
				'bookingValue'     => $reg['booking_value'],
				'bookingTreatment' => $reg['booking_treatment'],
				'sessionTime'      => $reg['session_time'],
				'focus'            => $reg['focus'],
				'conditions'       => $conds,
				'treatments'       => $reg['treatments'],
				'description'      => $reg['description'],
			);
		}

		$config = array(
			'defaultRegion'          => $default_key,
			'bookingUrl'             => $booking_url,
			'bodyFieldSelector'      => $settings['body_field_selector'],
			'treatmentFieldSelector' => $settings['treatment_field_selector'],
			'regions'                => $client_regions,
		);

		$trust_items = array_values(
			array_filter(
				array_map( 'trim', explode( ',', $settings['trust_items'] ) )
			)
		);

		$active_conditions = $client_regions[ $default_key ]['conditions'];

		ob_start();
		?>
		<section
			class="al-anatomy-wrap"
			data-al-config="<?php echo esc_attr( wp_json_encode( $config ) ); ?>"
		>
			<div class="al-anatomy-container al-anatomy-grid">

				<!-- Left Column: Intro & Quick Region Selector -->
				<div class="al-anatomy-copy">
					<?php if ( ! empty( $settings['eyebrow'] ) ) : ?>
						<span class="al-anatomy-eyebrow"><?php echo esc_html( $settings['eyebrow'] ); ?></span>
					<?php endif; ?>

					<h1 class="al-anatomy-title">
						<?php echo esc_html( $settings['heading'] ); ?>
						<?php if ( ! empty( $settings['heading_italic'] ) ) : ?>
							<em><?php echo esc_html( $settings['heading_italic'] ); ?></em>
						<?php endif; ?>
						<?php echo esc_html( $settings['heading_suffix'] ); ?>
					</h1>

					<?php if ( ! empty( $settings['subtitle'] ) ) : ?>
						<p class="al-anatomy-subtitle"><?php echo esc_html( $settings['subtitle'] ); ?></p>
					<?php endif; ?>

					<div class="al-anatomy-selector">
						<span class="al-anatomy-selector-label"><?php esc_html_e( 'Select Body Region', 'addlife-anatomy' ); ?></span>
						<div class="al-anatomy-pills" role="tablist" aria-label="<?php esc_attr_e( 'Body regions', 'addlife-anatomy' ); ?>">
							<?php foreach ( $regions as $key => $reg ) :
								$is_active = ( $key === $default_key );
								?>
								<button
									type="button"
									role="tab"
									aria-selected="<?php echo $is_active ? 'true' : 'false'; ?>"
									class="al-anatomy-pill <?php echo $is_active ? 'is-active' : ''; ?>"
									data-region="<?php echo esc_attr( $key ); ?>"
								>
									<?php echo esc_html( $reg['name'] ); ?>
								</button>
							<?php endforeach; ?>
						</div>
					</div>

					<div class="al-anatomy-cta-row">
						<a href="<?php echo esc_url( $booking_url ); ?>" class="al-anatomy-btn al-anatomy-btn-primary al-anatomy-general-book">
							<?php echo esc_html( $settings['primary_cta_label'] ); ?>
						</a>
						<?php if ( ! empty( $settings['secondary_cta_label'] ) && ! empty( $second_url ) ) : ?>
							<a href="<?php echo esc_url( $second_url ); ?>" class="al-anatomy-btn al-anatomy-btn-secondary">
								<?php echo esc_html( $settings['secondary_cta_label'] ); ?>
							</a>
						<?php endif; ?>
					</div>

					<?php if ( ! empty( $trust_items ) ) : ?>
						<div class="al-anatomy-trust-strip">
							<?php foreach ( $trust_items as $item ) : ?>
								<span class="al-anatomy-trust-item">
									<span class="al-anatomy-trust-dot" aria-hidden="true"></span>
									<?php echo esc_html( $item ); ?>
								</span>
							<?php endforeach; ?>
						</div>
					<?php endif; ?>
				</div>

				<!-- Center Column: Interactive Skeleton Stage -->
				<div class="al-anatomy-stage-col">
					<div class="al-anatomy-stage">
						<?php if ( ! empty( $settings['stage_badge'] ) ) : ?>
							<div class="al-anatomy-stage-top">
								<span class="al-anatomy-stage-badge"><?php echo esc_html( $settings['stage_badge'] ); ?></span>
							</div>
						<?php endif; ?>

						<div class="al-anatomy-frame">
							<img
								src="<?php echo esc_url( $settings['skeleton_image'] ); ?>"
								alt="<?php echo esc_attr( $settings['skeleton_alt'] ); ?>"
								class="al-anatomy-skeleton-img"
								width="832"
								height="1248"
							/>

							<div class="al-anatomy-hotspot-layer">
								<?php foreach ( $regions as $key => $reg ) :
									$is_active = ( $key === $default_key );
									?>
									<button
										type="button"
										class="al-anatomy-hotspot <?php echo $is_active ? 'is-active' : ''; ?>"
										data-region="<?php echo esc_attr( $key ); ?>"
										aria-label="<?php echo esc_attr( $reg['name'] ); ?>"
										aria-pressed="<?php echo $is_active ? 'true' : 'false'; ?>"
										style="top: <?php echo esc_attr( $reg['hotspot_top'] ); ?>%; left: <?php echo esc_attr( $reg['hotspot_left'] ); ?>%;"
									>
										<span class="al-anatomy-pulse" aria-hidden="true"></span>
										<span class="al-anatomy-core" aria-hidden="true"></span>
										<span class="al-anatomy-tooltip" aria-hidden="true"><?php echo esc_html( $reg['name'] ); ?></span>
									</button>
								<?php endforeach; ?>
							</div>
						</div>

						<?php if ( ! empty( $settings['stage_hint'] ) ) : ?>
							<div class="al-anatomy-stage-bottom">
								<span class="al-anatomy-stage-hint"><?php echo esc_html( $settings['stage_hint'] ); ?></span>
							</div>
						<?php endif; ?>
					</div>
				</div>

				<!-- Right Column: Live Region Detail Card -->
				<div class="al-anatomy-panel-col">
					<aside class="al-anatomy-panel" aria-live="polite">
						<div class="al-anatomy-panel-header">
							<div>
								<span class="al-anatomy-panel-kicker"><?php esc_html_e( 'Selected Region', 'addlife-anatomy' ); ?></span>
								<h2 class="al-anatomy-panel-title" data-al-field="name"><?php echo esc_html( $active['name'] ); ?></h2>
							</div>
							<span class="al-anatomy-panel-code" data-al-field="code"><?php echo esc_html( $active['code'] ); ?></span>
						</div>

						<div class="al-anatomy-panel-visual">
							<img
								src="<?php echo esc_url( $active['image'] ); ?>"
								alt="<?php echo esc_attr( $active['image_alt'] ); ?>"
								data-al-field="image"
								width="1280"
								height="720"
								decoding="async"
							/>
						</div>

						<div>
							<div class="al-anatomy-section-label"><?php esc_html_e( 'Common Conditions', 'addlife-anatomy' ); ?></div>
							<div class="al-anatomy-conditions" data-al-field="conditions">
								<?php foreach ( $active_conditions as $cond ) : ?>
									<span class="al-anatomy-condition-tag"><?php echo esc_html( $cond ); ?></span>
								<?php endforeach; ?>
							</div>
						</div>

						<div class="al-anatomy-care-box">
							<div class="al-anatomy-section-label" style="margin-bottom: 4px;"><?php esc_html_e( 'Recommended Care', 'addlife-anatomy' ); ?></div>
							<p class="al-anatomy-care-text" data-al-field="treatments"><?php echo esc_html( $active['treatments'] ); ?></p>
						</div>

						<p class="al-anatomy-panel-desc" data-al-field="description"><?php echo esc_html( $active['description'] ); ?></p>

						<div class="al-anatomy-panel-meta">
							<div class="al-anatomy-meta-item">
								<span><?php esc_html_e( 'Typical Session', 'addlife-anatomy' ); ?></span>
								<strong data-al-field="sessionTime"><?php echo esc_html( $active['session_time'] ); ?></strong>
							</div>
							<div class="al-anatomy-meta-item">
								<span><?php esc_html_e( 'Primary Goal', 'addlife-anatomy' ); ?></span>
								<strong data-al-field="focus"><?php echo esc_html( $active['focus'] ); ?></strong>
							</div>
						</div>

						<button
							type="button"
							class="al-anatomy-btn al-anatomy-btn-accent al-anatomy-book-btn"
							data-al-field="bookBtn"
						>
							<?php
							echo esc_html(
								sprintf(
									/* translators: %s: Selected body region name */
									__( 'Book Assessment for %s', 'addlife-anatomy' ),
									$active['name']
								)
							);
							?>
						</button>
					</aside>
				</div>

			</div>
		</section>
		<?php
		return ob_get_clean();
	}
}
