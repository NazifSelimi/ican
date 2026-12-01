<!doctype html>
<html>
<body style="margin:0;padding:24px;background:#f4f7fa;font-family:Arial,Helvetica,sans-serif;color:#00416e;">
  <table role="presentation" width="100%" style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;">
    <tr><td style="background:#00416e;padding:24px;color:#ffffff;">
      <p style="margin:0;color:#bee100;font-weight:bold;letter-spacing:1px;text-transform:uppercase;font-size:13px;">iCan · Youth Resource Center</p>
      <h1 style="margin:8px 0 0;font-size:24px;">{{ $event['name'] }}</h1>
      <p style="margin:6px 0 0;opacity:.85;">{{ $event['when'] }} · {{ $event['where'] }}</p>
    </td></tr>
    <tr><td style="padding:24px;">
      <p style="margin:0 0 16px;">Hi {{ $ticket->name }}, you're on the list! 🎉</p>
      <p style="margin:0 0 8px;">Your ticket number:</p>
      <p style="margin:0 0 20px;font-size:28px;font-weight:bold;">#{{ $ticket->code }}</p>
      <p style="margin:0 0 20px;">Show this number at the entrance. Entry is free.</p>
      <p style="margin:0;color:#555;font-size:13px;">Signed up by mistake or can't come? Just reply to this email.</p>
    </td></tr>
  </table>
</body>
</html>
