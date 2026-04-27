import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const payload = await req.json();

    const data = payload?.data;
    if (!data) {
      return Response.json({ error: 'No data' }, { status: 400 });
    }

    const submittedAt = data.submitted_at
      ? new Date(data.submitted_at).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' })
      : '未知';

    const htmlBody = `
<!DOCTYPE html>
<html lang="zh-TW">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f9f7f4;font-family:'Helvetica Neue',Arial,sans-serif;">
  <div style="max-width:560px;margin:40px auto;background:#ffffff;border:1px solid #e0d8cc;">
    <div style="background:#2c2c2c;padding:32px 40px;">
      <p style="margin:0;font-size:11px;letter-spacing:0.4em;color:#8a7f72;">MODEST INTERIOR DESIGN</p>
      <h1 style="margin:12px 0 0;font-size:20px;font-weight:300;color:#f9f7f4;letter-spacing:0.08em;">新預約諮詢通知</h1>
    </div>
    <div style="padding:40px;">
      <p style="margin:0 0 28px;font-size:13px;color:#8a7f72;line-height:1.8;">您好，以下是一筆新的線上預約諮詢資訊，請盡快與客戶聯繫。</p>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #f0ece6;font-size:11px;letter-spacing:0.2em;color:#b8aea0;width:30%;">姓名</td>
          <td style="padding:14px 0;border-bottom:1px solid #f0ece6;font-size:14px;color:#2c2c2c;">${data.name || '未填寫'}</td>
        </tr>
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #f0ece6;font-size:11px;letter-spacing:0.2em;color:#b8aea0;">電話</td>
          <td style="padding:14px 0;border-bottom:1px solid #f0ece6;font-size:14px;color:#2c2c2c;">${data.phone || '未填寫'}</td>
        </tr>
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #f0ece6;font-size:11px;letter-spacing:0.2em;color:#b8aea0;">地區</td>
          <td style="padding:14px 0;border-bottom:1px solid #f0ece6;font-size:14px;color:#2c2c2c;">${data.region || '未填寫'}</td>
        </tr>
        <tr>
          <td style="padding:14px 0;border-bottom:1px solid #f0ece6;font-size:11px;letter-spacing:0.2em;color:#b8aea0;">預估坪數</td>
          <td style="padding:14px 0;border-bottom:1px solid #f0ece6;font-size:14px;color:#2c2c2c;">${data.area || '未填寫'}</td>
        </tr>
        <tr>
          <td style="padding:14px 16px 14px 0;font-size:11px;letter-spacing:0.2em;color:#b8aea0;vertical-align:top;">需求備註</td>
          <td style="padding:14px 0;font-size:14px;color:#2c2c2c;line-height:1.8;">${data.notes || '（無）'}</td>
        </tr>
      </table>
      <div style="margin-top:32px;padding:16px 20px;background:#f9f7f4;border-left:2px solid #c4b9a8;">
        <p style="margin:0;font-size:11px;color:#b8aea0;letter-spacing:0.1em;">提交時間：${submittedAt}</p>
      </div>
    </div>
    <div style="padding:24px 40px;border-top:1px solid #e0d8cc;text-align:center;">
      <p style="margin:0;font-size:10px;letter-spacing:0.25em;color:#c4b9a8;">謙設計制作 MODEST INTERIOR DESIGN</p>
    </div>
  </div>
</body>
</html>`;

    const resendApiKey = Deno.env.get('RESEND_API_KEY');

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: '謙設計制作 <noreply@modestdesign.studio>',
        to: ['modest.interiordesign@gmail.com'],
        subject: `【新預約諮詢】${data.name || '新客戶'} — ${data.region || ''} ${data.area || ''}`,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      return Response.json({ error: err }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});