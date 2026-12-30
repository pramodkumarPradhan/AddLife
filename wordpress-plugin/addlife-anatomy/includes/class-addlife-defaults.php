<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Addlife_Anatomy_Defaults {

	/**
	 * General plugin settings defaults.
	 *
	 * @return array
	 */
	public static function get_settings() {
		return array(
			'eyebrow'                  => 'Interactive Joint Guide',
			'heading'                  => 'Pinpoint where it hurts.',
			'heading_italic'           => 'Move freely',
			'heading_suffix'           => 'again.',
			'subtitle'                 => 'Tap any joint on the skeleton to inspect common areas of concern and learn how a physiotherapist assesses them. [TO CONFIRM]',
			'primary_cta_label'        => 'Book Assessment',
			'booking_url'              => '#appointment',
			'secondary_cta_label'      => 'View Treatments',
			'secondary_url'            => '#treatments',
			'default_region'           => 'lower-back',
			'skeleton_image'           => ADDLIFE_ANATOMY_URL . 'assets/images/skeleton-anatomy.jpg',
			'skeleton_alt'             => 'Interactive anterior human skeleton diagram',
			'stage_badge'              => 'ANTERIOR VIEW • 9 REGIONS',
			'stage_hint'               => 'Tap any joint marker to inspect',
			'trust_items'              => '[TO CONFIRM] 45-min 1:1 sessions, [TO CONFIRM] Same-week slots, Hands-on + rehab gym',
			'body_field_selector'      => 'select[name="form_fields[body_part]"], select[name="body_part"], select[name="bodyPart"], #booking-body-part',
			'treatment_field_selector' => 'select[name="form_fields[treatment]"], select[name="treatment"], #booking-treatment',
		);
	}

	/**
	 * Default 9 anatomical regions.
	 *
	 * @return array
	 */
	public static function get_regions() {
		$base_url = ADDLIFE_ANATOMY_URL . 'assets/images/joints/';

		return array(
			'head-neck'  => array(
				'id'                => 'head-neck',
				'code'              => 'C1–C7',
				'name'              => 'Head & Neck',
				'image'             => $base_url . 'head-neck.jpg',
				'image_alt'         => 'Cervical spine and neck anatomical view',
				'booking_value'     => 'Head & Neck',
				'booking_treatment' => 'Manual Therapy',
				'session_time'      => '[TO CONFIRM] 45 min',
				'focus'             => 'Cervical Mobility',
				'hotspot_top'       => 19.0,
				'hotspot_left'      => 50.0,
				'conditions'        => 'Cervical Pain, Neck Stiffness, Tension Migraines',
				'treatments'        => 'Cervical Mobilisation, Trigger Point Release & Postural Retraining [TO CONFIRM]',
				'description'       => 'Gentle manual joint decompression and deep neck flexor strengthening to ease stiffness, nerve irritation, and screen-related headaches. [TO CONFIRM]',
			),
			'shoulder'   => array(
				'id'                => 'shoulder',
				'code'              => 'GH-JT',
				'name'              => 'Shoulder',
				'image'             => $base_url . 'shoulder.jpg',
				'image_alt'         => 'Shoulder glenohumeral joint anatomical view',
				'booking_value'     => 'Shoulder',
				'booking_treatment' => 'Orthopaedic Physiotherapy',
				'session_time'      => '[TO CONFIRM] 45 min',
				'focus'             => 'Range & Stability',
				'hotspot_top'       => 23.5,
				'hotspot_left'      => 36.8,
				'conditions'        => 'Frozen Shoulder, Rotator Cuff Tear, Impingement',
				'treatments'        => 'Capsular Stretching, Rotator Cuff Loading & Scapular Control [TO CONFIRM]',
				'description'       => 'Progressive joint mobilisation paired with rotator cuff strengthening to restore painless overhead reach and sleeping comfort. [TO CONFIRM]',
			),
			'elbow'      => array(
				'id'                => 'elbow',
				'code'              => 'ELB-L',
				'name'              => 'Elbow',
				'image'             => $base_url . 'elbow.jpg',
				'image_alt'         => 'Elbow joint anatomical view',
				'booking_value'     => 'Elbow',
				'booking_treatment' => 'Electrotherapy',
				'session_time'      => '[TO CONFIRM] 35 min',
				'focus'             => 'Tendon Recovery',
				'hotspot_top'       => 39.4,
				'hotspot_left'      => 68.4,
				'conditions'        => "Tennis Elbow, Golfer's Elbow, Tendinopathy",
				'treatments'        => 'Eccentric Tendon Loading, Shockwave Therapy & Myofascial Release [TO CONFIRM]',
				'description'       => 'Targeted forearm tendon loading and therapeutic ultrasound or shockwave to calm persistent outer or inner elbow pain and rebuild grip. [TO CONFIRM]',
			),
			'wrist-hand' => array(
				'id'                => 'wrist-hand',
				'code'              => 'WR-CMC',
				'name'              => 'Wrist & Hand',
				'image'             => $base_url . 'wrist-hand.jpg',
				'image_alt'         => 'Wrist and hand carpal bones anatomical view',
				'booking_value'     => 'Wrist & Hand',
				'booking_treatment' => 'Manual Therapy',
				'session_time'      => '[TO CONFIRM] 35 min',
				'focus'             => 'Nerve & Grip Care',
				'hotspot_top'       => 52.5,
				'hotspot_left'      => 74.0,
				'conditions'        => 'Carpal Tunnel, De Quervain Tenosynovitis, Joint Stiffness',
				'treatments'        => 'Median Nerve Gliding, Carpal Mobilisation & Fine Motor Rehab [TO CONFIRM]',
				'description'       => 'Precision nerve-gliding drills and wrist mobilisation to relieve tingling, thumb pain, and repetitive typing strain. [TO CONFIRM]',
			),
			'upper-back' => array(
				'id'                => 'upper-back',
				'code'              => 'T1–T12',
				'name'              => 'Upper Back',
				'image'             => $base_url . 'upper-back.jpg',
				'image_alt'         => 'Thoracic spine and upper back anatomical view',
				'booking_value'     => 'Upper Back',
				'booking_treatment' => 'Posture Correction',
				'session_time'      => '[TO CONFIRM] 45 min',
				'focus'             => 'Thoracic Alignment',
				'hotspot_top'       => 29.0,
				'hotspot_left'      => 50.0,
				'conditions'        => 'Postural Strain, Thoracic Stiffness, Scapular Pain',
				'treatments'        => 'Thoracic Extension Mobilisation & Scapular Endurance Training [TO CONFIRM]',
				'description'       => 'Hands-on thoracic rib and spine mobilisation combined with upper-back strengthening to reverse desk hunching and shoulder blade tension. [TO CONFIRM]',
			),
			'lower-back' => array(
				'id'                => 'lower-back',
				'code'              => 'L1–L5',
				'name'              => 'Lower Back',
				'image'             => $base_url . 'lower-back.jpg',
				'image_alt'         => 'Lumbar spine and lower back anatomical view',
				'booking_value'     => 'Lower Back',
				'booking_treatment' => 'Spine Rehabilitation',
				'session_time'      => '[TO CONFIRM] 45 min',
				'focus'             => 'Decompression & Core',
				'hotspot_top'       => 41.5,
				'hotspot_left'      => 50.0,
				'conditions'        => 'Sciatica, Slip Disc Rehab, Lumbar Strain',
				'treatments'        => 'Spinal Decompression, Core Stabilisation & Manual Therapy [TO CONFIRM]',
				'description'       => 'Targeted lumbar mobilisation, sciatic nerve gliding, and progressive core stability work to take pressure off irritated discs. [TO CONFIRM]',
			),
			'hip'        => array(
				'id'                => 'hip',
				'code'              => 'HIP-FX',
				'name'              => 'Hip',
				'image'             => $base_url . 'hip.jpg',
				'image_alt'         => 'Hip ball-and-socket joint anatomical view',
				'booking_value'     => 'Hip',
				'booking_treatment' => 'Post-Surgery Rehabilitation',
				'session_time'      => '[TO CONFIRM] 45 min',
				'focus'             => 'Stride & Pelvis',
				'hotspot_top'       => 50.5,
				'hotspot_left'      => 42.0,
				'conditions'        => 'Hip Joint Pain, Labral Irritation, Post-Replacement Rehab',
				'treatments'        => 'Pelvic Alignment, Glute Activation & Gait Retraining [TO CONFIRM]',
				'description'       => 'Joint-friendly strengthening and post-operative mobility protocols designed for balanced walking, stairs, and pain-free sitting. [TO CONFIRM]',
			),
			'knee'       => array(
				'id'                => 'knee',
				'code'              => 'KN-ACL',
				'name'              => 'Knee',
				'image'             => $base_url . 'knee.jpg',
				'image_alt'         => 'Knee joint and ACL anatomical view',
				'booking_value'     => 'Knee',
				'booking_treatment' => 'Sports Injury Rehabilitation',
				'session_time'      => '[TO CONFIRM] 50 min',
				'focus'             => 'Joint Load Control',
				'hotspot_top'       => 71.2,
				'hotspot_left'      => 43.2,
				'conditions'        => "ACL Rehab, Osteoarthritis, Runner's Knee",
				'treatments'        => 'Neuromuscular Control, Quadriceps Loading & Patellar Tracking [TO CONFIRM]',
				'description'       => 'Structured return-to-run and joint-unloading programmes for ligament injuries, meniscus tears, and age-related knee wear. [TO CONFIRM]',
			),
			'ankle-foot' => array(
				'id'                => 'ankle-foot',
				'code'              => 'ANK-PF',
				'name'              => 'Ankle & Foot',
				'image'             => $base_url . 'ankle-foot.jpg',
				'image_alt'         => 'Ankle joint and foot arch anatomical view',
				'booking_value'     => 'Ankle & Foot',
				'booking_treatment' => 'Orthopaedic Physiotherapy',
				'session_time'      => '[TO CONFIRM] 40 min',
				'focus'             => 'Balance & Arch',
				'hotspot_top'       => 90.5,
				'hotspot_left'      => 56.0,
				'conditions'        => 'Plantar Fasciitis, Ankle Sprain, Achilles Tendonitis',
				'treatments'        => 'Proprioceptive Balance Training, Fascia Release & Shockwave [TO CONFIRM]',
				'description'       => 'Calf-arch load management, ankle stability retraining, and shockwave therapy to resolve morning heel pain and prevent re-sprains. [TO CONFIRM]',
			),
		);
	}

	/**
	 * Fetch saved settings merged with defaults.
	 *
	 * @return array
	 */
	public static function get_saved_settings() {
		$saved = get_option( 'addlife_anatomy_settings', array() );
		if ( ! is_array( $saved ) ) {
			$saved = array();
		}
		return wp_parse_args( $saved, self::get_settings() );
	}

	/**
	 * Fetch saved regions merged with defaults.
	 *
	 * @return array
	 */
	public static function get_saved_regions() {
		$defaults = self::get_regions();
		$saved    = get_option( 'addlife_anatomy_regions', array() );

		if ( ! is_array( $saved ) ) {
			return $defaults;
		}

		$merged = array();
		foreach ( $defaults as $key => $default_region ) {
			$region_saved = isset( $saved[ $key ] ) && is_array( $saved[ $key ] ) ? $saved[ $key ] : array();
			$merged[ $key ] = wp_parse_args( $region_saved, $default_region );
			$merged[ $key ]['id'] = $key;
		}
		return $merged;
	}
}
