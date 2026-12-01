# Attendance (coming next)

Goal: replace the paper sign-in sheet with a digital check-in for people who come to iCan to study.

Nothing here is built yet. This note records the plan so the next step is easy to pick up.

## Where it will plug in

- A new route in `src/App.tsx`, e.g. `/attendance` (check-in screen for the front desk tablet)
  and `/attendance/admin` (staff view: today's visitors, history, export).
- The home page's "Check in at the desk" step already mentions digital check-in is coming.

## Suggested shape

```
features/attendance/
├── types.ts            ← Visitor, CheckIn types
├── api.ts              ← functions that talk to the backend (save / list check-ins)
├── CheckInPage.tsx     ← big, simple form: name (or pick from returning visitors) → "Check in"
├── AdminPage.tsx       ← table of check-ins, filter by date, export to CSV
└── *.module.css
```

## Things to decide before building

1. **Where data is stored.** A website alone cannot save data for everyone — it needs a backend.
   Easy options: Supabase or Firebase (hosted database + login), or a small Node/Express API.
2. **What we record.** Name, date/time in, time out? Purpose of visit? School/university?
   Keep it minimal: this is personal data, so we need a short privacy note and a retention period.
3. **Who can see it.** Staff login for the admin view.
4. **How people check in.** Tablet at the desk, QR code on the wall that opens the page on their phone, or both.
