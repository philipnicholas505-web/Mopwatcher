# Mopmatcher

A mobile-friendly cleaning marketplace prototype connecting customers with independent residential and commercial cleaners.

## Run locally

Open `index.html` in a browser, or serve the project with Python:

```sh
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000). The frontend uses sample data and browser local storage; it does not require a build step, API key, paid service, or external assets. Cleaner and customer actions are a frontend prototype and are not connected to real accounts, bookings, or payments.

## Included

- Customer marketplace with service and location search, cleaner profiles, favorites, and a booking request flow with hourly estimates and add-ons.
- Cleaner portal prototype for requests, services and pricing, profile details, availability, earnings, and reviews.
- Six sample metro areas with sample ZIP-code search, plus a 15% marketplace commission on completed bookings.

The customer-facing marketplace is branded MopMatch, independent cleaners use MopMatcher, and the provider portal is MopMatcherz. Shared accounts, database-backed bookings, and payment processing can be added behind these frontend flows later.
