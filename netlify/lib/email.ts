import { Resend } from 'resend';
import { CONTACT_EMAIL } from '../../shared/site.mjs';

// Resend returns API failures in `error` rather than throwing them.
type StudioEmail = {
    to: string[];
    subject: string;
    html: string;
    text?: string;
};

export async function sendStudioEmail(message: StudioEmail) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error('RESEND_API_KEY is not configured');

    const { data, error } = await new Resend(apiKey).emails.send({
        ...message,
        from: `AGENS <${CONTACT_EMAIL}>`,
        replyTo: CONTACT_EMAIL,
    });
    if (error) throw new Error(error.message);
    return data;
}
