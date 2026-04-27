import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const payload = await req.json();

    const data = payload.data;

    if (!data) {
      return Response.json({ error: 'No data provided' }, { status: 400 });
    }

    const body = `您收到一筆新的預約申請：

----------------------

姓名：${data.name || ''}

電話：${data.phone || ''}

地區：${data.region || ''}

預估坪數：${data.area || ''}

需求備註：
${data.notes || '（無）'}

----------------------

請儘快聯繫客戶。`;

    await base44.asServiceRole.integrations.Core.SendEmail({
      to: 'modest.interiordesign@gmail.com',
      from_name: '謙設計制作 官網系統',
      subject: '【預約諮詢】新客戶填寫表單',
      body,
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});