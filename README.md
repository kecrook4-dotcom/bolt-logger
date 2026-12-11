# Bolt Charge Intelligence

A private, offline-first GitHub Pages app for a Chevrolet Bolt EV. Replaces the former Bolt Log and Bolt Charge interfaces while preserving their history in Git and their existing browser localStorage keys.

## Workflow

1. Export **All sensors** from Car Scanner Pro (Chevrolet Bolt 2017–2020 profile).
2. Paste into the app and select **Import snapshot**.
3. Adjust start/target SOC, capacity and current DC power to estimate charging time.
4. Import multiple readings over a session. The model interpolates observed power within the measured SOC range and extrapolates elsewhere using a provisional baseline curve.
5. Export JSON backups regularly. Restore merges by timestamp; duplicate timestamps are ignored.

## Limitations

- The baseline power curve is illustrative, **not** a validated Bolt charging specification. Early predictions can be substantially wrong.
- The measured power is derived from the Car Scanner **Charger - HV Current** and **Charger - HV Voltage** PIDs; it is not a utility-billed energy measurement.
- Charging status is inferred from positive charger power, not vehicle ignition state.
- Empty PID fields are missing, not zero. The car-OFF post-session export may contain no useful battery fields and will be rejected rather than inventing readings.
- The app is local-only; it does not contact the vehicle or upload readings. Clearing site data removes locally stored snapshots.
- Legacy localStorage keys `bolt-log-v1`, `bolt-charge-settings` and `bolt-charge-soc` are deliberately left untouched.

## Review

This is a candidate for review before merging to the GitHub Pages branch. Test importing real charging and post-charge exports, manual target changes, JSON export/import and offline reopening on the Pixel. The original app remains available on main until this PR is merged.
