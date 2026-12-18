export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const portfolioEmail = "aayushimalik202@gmail.com";

export function buildContactMailto({ name, email, subject, message }: ContactMessage): string {
  const body = `${message}\n\nName: ${name}\nEmail: ${email}`;
  const params = new URLSearchParams({ subject, body });

  return `mailto:${portfolioEmail}?${params.toString()}`;
}