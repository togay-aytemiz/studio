import { recordLead } from '../lib/toolMetrics';
import { sendStudioEmail } from '../lib/email';
import { CONTACT_EMAIL } from '../../shared/site.mjs';

export const handler = async (event: any) => {
    // CORS headers
    const headers = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
    };

    // Handle preflight OPTIONS request
    if (event.httpMethod === 'OPTIONS') {
        return {
            statusCode: 200,
            headers,
            body: ''
        };
    }

    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            headers,
            body: JSON.stringify({ error: 'Method not allowed' })
        };
    }

    try {
        const {
            toolSlug,
            customerEmail,
            customerSubject,
            customerHtml,
            customerText,
            adminSubject,
            adminHtml,
            adminText
        } = JSON.parse(event.body);

        if (!adminSubject || !adminHtml) {
            return {
                statusCode: 400,
                headers,
                body: JSON.stringify({ error: 'Missing required fields' })
            };
        }

        // 1. Send email to Customer (optional)
        if (customerEmail && customerSubject && customerHtml) {
            await sendStudioEmail({
                to: [customerEmail],
                subject: customerSubject,
                html: customerHtml,
                text: customerText,
            });
        }

        // 2. Send notification to You (Admin)
        await sendStudioEmail({
            to: [CONTACT_EMAIL],
            subject: adminSubject,
            html: adminHtml,
            text: adminText
        });
        await recordLead(event, toolSlug);

        return {
            statusCode: 200,
            headers,
            body: JSON.stringify({ success: true })
        };

    } catch (error) {
        console.error('Email error:', error);
        return {
            statusCode: 500,
            headers,
            body: JSON.stringify({ error: 'Email sending failed' })
        };
    }
};
