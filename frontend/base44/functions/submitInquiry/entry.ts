import { createClientFromRequest } from "npm:@base44/sdk@0.8.38";

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json();
    if (!body.name || !body.email || !body.message || !["Quote", "Contact", "Job"].includes(body.type)) {
      return Response.json({ error: "Required inquiry fields are missing" }, { status: 400 });
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email);
    if (!emailOk) return Response.json({ error: "A valid email is required" }, { status: 400 });
    const record = await base44.asServiceRole.entities.LeadInquiry.create({
      inquiry_id: crypto.randomUUID(), type: body.type, name: body.name, email: body.email,
      phone: body.phone || "", company: body.company || "", message: body.message,
      cv_url: body.cv_url || "", date: new Date().toISOString(), reference_id: body.reference_id || "",
      related_item: body.related_item || ""
    });
    const admins = await base44.asServiceRole.entities.User.filter({ role: "admin" }, "-created_date", 20);
    await Promise.all(admins.map((admin) => base44.asServiceRole.integrations.Core.SendEmail({
      to: admin.email, from_name: "Altitude Media", subject: `New ${body.type} inquiry — ${body.name}`,
      body: `Reference: ${body.reference_id || record.id}\nName: ${body.name}\nEmail: ${body.email}\nPhone: ${body.phone || "Not supplied"}\nCompany: ${body.company || "Not supplied"}\nRelated item: ${body.related_item || "General"}\n\n${body.message}`
    })));
    return Response.json({ success: true, id: record.id });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});
