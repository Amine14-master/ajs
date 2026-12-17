# Registration analytics

The public site records privacy-safe registration-funnel events through `/api/track-event`. Events are stored in the existing Firebase Realtime Database under `analytics_events`; visitor registrations remain in the existing `visitors` collection.

## Event lifecycle

`homepage_view`, `registration_popup_view`, `registration_popup_close`, and `registration_cta_click` cover the website entry points. Form events record starts, completed field names (never field values), validation errors, and submission attempts. `visitor_registration_success` is emitted only after the Firebase write or the resilient `/api/register-lead` fallback returns success. Badge generation and email delivery are tracked independently, so a delivery failure does not turn a successful registration into a failed registration.

Each event contains an anonymous session ID, page URL without query data, device/browser category, normalized traffic source, UTM source/medium/campaign, funnel stage, status, optional internal registration ID, and timestamp. Names, email addresses, phone numbers, CV content, passwords, and other form values are not sent to analytics.

## Admin API and page

The authenticated admin app exposes `/registration-analytics`. It calls `GET /api/admin-analytics` with the Firebase Auth ID token. The API validates the date range, reads analytics through the existing Firebase rules, calculates distinct-session funnel metrics, device/source performance, timeline data, popup performance, and paginated event rows. CSV export is generated in the browser from the redacted event table.

Deploy the updated Firebase Realtime Database rules in `database.rules.json` before enabling the dashboard. The `analytics_events` write rule accepts only new, schema-shaped events; reads require an authenticated Firebase user. No new database or credentials are introduced.
