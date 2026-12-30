# Addlife Physiotherapy — WordPress + Elementor Rebuild & Staging Guide

> **Staging First:** Never install or test changes directly on the live website. Complete every step below on a **staging copy** of your WordPress site first, verify mobile + form submissions, and only push to live after clinical content sign-off.

---

## Part 1: Install the `[addlife_anatomy]` Plugin on Staging

1. Log into your **WordPress Staging Admin** (`/wp-admin`).
2. Go to **Plugins → Add New → Upload Plugin**.
3. Choose `addlife-anatomy.zip` (located at `c:\Addlife\addlife-anatomy.zip`) and click **Install Now**, then **Activate Plugin**.
4. In the left sidebar, open **Addlife Anatomy**:
   - Edit hero headline/subtitle, booking section anchor (`#appointment` or `/book-visit/`), or swap the main skeleton diagram using **Choose from Media Library**.
   - Expand any of the **9 Body Regions** (`Head & Neck`, `Shoulder`, `Elbow`, `Wrist & Hand`, `Upper Back`, `Lower Back`, `Hip`, `Knee`, `Ankle & Foot`) to edit its title, anatomical code, conditions (comma-separated), recommended care, description, session time, goal, hotspot `%` coordinates, or joint image.
   - Click **Save All Anatomy Settings**.
5. Open your **Homepage** in **Edit with Elementor**, add a **Shortcode** widget inside a full-width container (padding `0`), and paste:
   ```text
   [addlife_anatomy]
   ```
   *(Optional attributes: `[addlife_anatomy default="knee" booking_url="#appointment"]`)*

### Performance & Security Notes
- The plugin CSS, JS, and fonts are **only loaded on pages that contain `[addlife_anatomy]`**.
- All admin saves require `manage_options` capability + WordPress nonce verification (`check_admin_referer`) and sanitize all inputs (`sanitize_text_field`, `sanitize_textarea_field`, `esc_url_raw`, clamped coordinates `5–95%`). All output is escaped (`esc_html`, `esc_attr`, `esc_url`, `wp_json_encode`).

---

## Part 2: Elementor Global Design System (Exact Match)

Set these in **Elementor → Site Settings**:

### Global Colors
| Token | Hex | Usage |
| :--- | :--- | :--- |
| Canvas | `#F9F7F3` | Main page background |
| Surface | `#FFFFFF` | Cards, pills, form background |
| Sand | `#F1EDE4` | Alternating section backgrounds (Treatments, Specialists, Booking) |
| Sage | `#E6F0EF` | Condition tags, icon badges |
| Brand Teal | `#0D4F54` | Primary buttons, active region pills, headings accent |
| Teal Hover | `#093B3F` | Button hover state |
| Terracotta | `#C85A32` | Eyebrow accent bars, active joint markers, panel CTA |
| Primary Ink | `#162326` | Headings & primary body copy |
| Secondary Ink | `#516063` | Subtitles & descriptions |
| Muted Ink | `#728083` | Uppercase field labels & indices |
| Hairline Border | `#E3DDD2` | Card & section borders (`1px solid`) |
| Dark Footer | `#112326` | Footer background (with `#F9F7F3` text) |

### Global Fonts & Spacing
- **Headings (`H1`–`H3`):** `Fraunces` (Weight `500`, line-height `1.08–1.2`, letter-spacing `-0.025em`)
- **Body & UI:** `Plus Jakarta Sans` (`16px` body, `1.6` line-height; buttons/labels `600`)
- **Container Max Width:** `1240px` (Side padding: `20px` mobile, `32px` tablet/desktop)
- **Section Vertical Padding:** `64px` top/bottom mobile, `92px` top/bottom desktop
- **Border Radius:** Cards `18px`, inner media/boxes `12px`, inputs `6px`, buttons/pills `999px`

---

## Part 3: Building the Other Sections in Elementor

### 1. Header (Elementor Theme Builder → Header or Top Container)
- **Structure:** Sticky Container (`100%` width, background `rgba(249, 247, 243, 0.92)` with backdrop blur `10px`, bottom border `1px solid #E3DDD2`, height `74px`).
- **Inner Container (`1240px`, Flex Row, Space Between):**
  - **Left:** Site Logo / clinic icon + Brand Name (`Addlife` in `Fraunces`) + Subtitle (`PHYSIOTHERAPY` uppercase).
  - **Center:** Nav Menu / Icon List with anchor links: `#home` (Anatomy Guide), `#about` (Our Clinic), `#treatments` (Treatments), `#specialists` (Specialists), `#contact` (Contact). Hide on mobile and show Elementor Menu Toggle drawer.
  - **Right:** Phone text link (`[TO CONFIRM: Clinic Phone]`) + Pill Button (`Book Visit` → `#appointment`, `#0D4F54` background, radius `999px`).

### 2. Our Clinic (`#about`)
- **Outer Container:** Background `#F9F7F3`, padding `92px 32px` (`64px 20px` mobile).
- **Inner Container (`1240px`):** 2-column Grid/Flex (`1.05fr / 1fr`, gap `56px` desktop, stacked `1fr` on mobile).
  - **Left:** Image widget (`aspect-ratio: 4/3`, border-radius `18px`, border `1px solid #E3DDD2`, `object-fit: cover`) using `client/public/assets/clinic-interior.jpg` (or real clinic photography `[TO CONFIRM]`).
  - **Right:**
    - Eyebrow: `ABOUT ADDLIFE`
    - H2 (`Fraunces`): `[TO CONFIRM: Clinic Philosophy Headline]`
    - Body text: `[TO CONFIRM: Clinic overview paragraph describing session structure]`
    - **Bottom Stats Row (3 columns, top border `1px solid #E3DDD2`, padding-top `24px`):**
      - Stat 1: `[TO CONFIRM: Years in practice]`
      - Stat 2: `[TO CONFIRM: Patients treated]`
      - Stat 3: `[TO CONFIRM: Care ratio / metric]`

### 3. Treatments (`#treatments`)
- **Outer Container:** Background `#F1EDE4`, top & bottom border `1px solid #E3DDD2`, padding `92px 32px`.
- **Header Row:** Eyebrow `TREATMENTS` + H2 (`[TO CONFIRM: Section Headline]`) on left; short helper text on right (`Select any treatment below to pre-fill your appointment request.`).
- **Cards Grid:** Elementor **Grid Container** (`4 columns` desktop, `2 columns` tablet, `1 column` mobile; `gap: 1px`, background `#E3DDD2`, outer border `1px solid #E3DDD2`, border-radius `18px`, overflow hidden).
  - Each card (`#FFFFFF` background):
    - Top Image (`16:10`, `object-fit: cover`, bottom border `1px solid #E3DDD2`)
    - Body (`padding: 20px 22px 22px`): Icon + Index (`01`–`08` monospace) row, Title (`Fraunces 20px`), Description (`[TO CONFIRM]` clinical copy), and Button/Link (`Select in booking →` pointing to `#appointment?treatment=...`).
  - Available local assets in `client/public/assets/`: `treatments/manual-therapy.jpg`, `treatments/sports-rehab.jpg`, `treatments/posture-correction.jpg`, and `joints/*.jpg`.

### 4. How We Work / Commitments *(Optional Section)*
- **Outer Container:** `#F9F7F3`, 2-column split (`0.85fr / 1.15fr`, gap `64px`).
- **Left:** Eyebrow + Heading + Short intro.
- **Right:** 4 stacked rows separated by `1px solid #E3DDD2` borders, numbered `01`–`04` in `#C85A32` monospace (`[TO CONFIRM]` clinic process steps).

### 5. Specialists (`#specialists`)
- **Outer Container:** `#F1EDE4`, top & bottom border `1px solid #E3DDD2`.
- **3-Column Grid** (`gap: 24px`, stacked `1fr` on mobile):
  - Each Card (`#FFFFFF`, `border: 1px solid #E3DDD2`, `border-radius: 18px`):
    - Square top-aligned photo (`aspect-ratio: 1/1`, `object-position: center top`) — replace demo portraits with real team photos `[TO CONFIRM]`.
    - Role (`[TO CONFIRM: Qualification & Focus]`), Name (`[TO CONFIRM: Doctor Name]`), Bio (`[TO CONFIRM]`), and secondary pill button (`Book Consultation` → `#appointment`).

### 6. Patient Testimonials *(Optional Section)*
- **3-Column Grid** on `#F9F7F3` (`gap: 24px`): White cards (`padding: 28px`, `border-radius: 18px`, `border: 1px solid #E3DDD2`) with verified patient quote, patient name/initials, and region tag — **all `[TO CONFIRM]`** until you collect real patient consent/reviews.

### 7. Book Visit / Appointment Form (`#appointment`)
Use **Elementor Pro Form**, **WPForms**, or **Fluent Forms** inside the 2-column `#F1EDE4` booking section:
- **Left Column:** Eyebrow `BOOK AN APPOINTMENT`, H2, short instructions, and white Info Card (`border-radius: 12px`) with `[TO CONFIRM: Clinic Hours]` and `[TO CONFIRM: Clinic Address & Parking]`.
- **Right Column (White Form Card, `padding: 34px`, `border-radius: 18px`, `box-shadow`):**
  1. `Patient Name` (Text, Required)
  2. `Phone Number` (Tel, Required)
  3. `Body Region` (Select dropdown — give the field the name/ID `body_part` with options matching the 9 region names: `Head & Neck`, `Shoulder`, `Elbow`, `Wrist & Hand`, `Upper Back`, `Lower Back`, `Hip`, `Knee`, `Ankle & Foot`)
  4. `Treatment Focus` (Select dropdown — give the field the name/ID `treatment` with options matching your treatment names)
  5. `Preferred Date` (Date, Required)
  6. `Symptoms or Notes` (Textarea, Optional)
  - **Auto-Pre-fill:** Because the plugin includes `select[name="form_fields[body_part]"], select[name="body_part"]` and `select[name="form_fields[treatment]"], select[name="treatment"]`, clicking **"Book Assessment for [Region]"** in the skeleton automatically selects those dropdowns and scrolls smoothly to `#appointment`.

### 8. Contact & Footer (`#contact`)
- **Outer Container:** Background `#112326`, padding `64px 32px 32px`.
- **4-Column Grid** (`1.3fr 1fr 0.9fr 1.1fr`, stacked on mobile) separated from the copyright bar by `1px solid rgba(249,247,243,0.12)`:
  1. Brand mark + Clinic Address `[TO CONFIRM]`
  2. Contact & Hours: Phone `[TO CONFIRM]`, Email `[TO CONFIRM]`, Weekday/Saturday Hours `[TO CONFIRM]`
  3. Quick Links: `#home`, `#about`, `#treatments`, `#specialists`, `#appointment`
  4. Directions Card (`rgba(255,255,255,0.06)`, border `rgba(255,255,255,0.12)`, border-radius `12px`) linking to the verified Google Maps URL `[TO CONFIRM]`.

---

## Part 4: Verified Clinic Content (`addlifehealthcare.in`) & Remaining `[TO CONFIRM]` Items

### Verified from `addlifehealthcare.in`
- **Doctors:**
  - `Dr. Jyotirmay Choudhary` — Masters in Physiotherapy (`BPT, MPT`), Apollo Institute, Hyderabad *(upload real photo via WP Media Library)*
  - `Dr. Sumanta Mishra` — `MBBS, MS (General Surgery), M.CH (Urology, CMC, Vellore), DNB (Genito-Urinary Surgery)`, Sr. Consultant, Renal Transplant, Urology *(upload real photo)*
  - `Dr. Atmaranjan Dash` — `MBBS, MS, MCh (Neurosurgery – AIIMS New Delhi, Gold Medalist)`, Senior Consultant – Neurosurgery *(upload real photo)*
- **Services:** `Physiotherapy & Rehabilitation`, `Occupational & Speech Therapy`, `Nutritional Counselling`, `Full Body Scan`, `Panchakarma & Chiropractic Care`, `In-Patient Rehab & Home Nursing`, `Obesity Care & Kangen Water Therapy`
- **Contact & Hours:**
  - Address: `Near Ajikali Press, Gopalgoan, Balasore`
  - Phone / Alt: `+91-7735147178` / `+91-9937390156`
  - Emails: `info@addlifehealthcare.in`, `support@addlifehealthcare.in`
  - Hours: `Monday – Sunday, 08:00 AM – 10:00 PM`
  - Health Articles: `https://addlifehealthcare.in/health-article/`

### Remaining `[TO CONFIRM]` Before Publishing Live
- [ ] **Membership / Care Tier Pricing:** `Basic Wellness`, `Standard Health`, and `Premium Care` currently show template placeholders on the live site (`$79 / $149 / $249` + Latin text) — replace with actual INR clinic fees.
- [ ] **Doctor Photos:** Upload the real doctor portraits from `addlifehealthcare.in/our-doctors/` to your WordPress Media Library.
- [ ] **Session Durations & Medical Copy:** Confirm all 9–10 joint condition tags, recommended care titles, and session durations inside **WP Admin → Addlife Anatomy** with Dr. Jyotirmay Choudhary.
- [ ] **Patient Reviews (if adding):** Add verified patient quotes only with patient consent.
