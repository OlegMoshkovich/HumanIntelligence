import { Resend } from "resend";

const recipient = "anna@aristovadesign.com";

function normalizeSessions(body: {
  sessions?: unknown;
  session?: unknown;
}): string[] {
  if (Array.isArray(body.sessions)) {
    return body.sessions
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean)
      .slice(0, 10)
      .map((item) => item.slice(0, 200));
  }
  if (typeof body.session === "string") {
    const session = body.session.trim().slice(0, 300);
    return session ? [session] : [];
  }
  return [];
}

export async function POST(request: Request) {
  let body: { name?: unknown; email?: unknown; session?: unknown; sessions?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Enter your name and email." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const sessions = normalizeSessions(body);
  if (!name || name.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Enter your name and email." }, { status: 400 });
  }
  if (sessions.length === 0) {
    return Response.json({ error: "Select at least one event." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "Registration is not available yet." }, { status: 503 });
  }

  const sessionText = sessions.map((item) => `• ${item}`).join("\n");
  const subjectSession =
    sessions.length === 1 ? sessions[0] : `${sessions[0]} (+${sessions.length - 1})`;

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send(
    {
      from: "Human x Intelligence <hello@mail.human-x-intelligence.com>",
      to: [recipient],
      replyTo: email,
      subject: `RSVP — ${name} — ${subjectSession}`,
      template: {
        id: "register-interest",
        variables: {
          VISITOR_NAME: name,
          VISITOR_EMAIL: email,
          SESSION: sessionText,
        },
      },
    },
    {
      idempotencyKey: `register-interest/${email.toLowerCase()}/${sessions
        .join("|")
        .replace(/[^\x20-\x7E]/g, "-")
        .slice(0, 180)}`,
    },
  );

  if (error) {
    console.error("Failed to send interest email:", error.message);
    return Response.json({ error: "Could not send your interest. Please try again." }, { status: 502 });
  }

  console.log("Sent interest email:", data?.id);
  return Response.json({ id: data?.id });
}
