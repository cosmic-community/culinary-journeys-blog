import { Resend } from 'resend';
import { ContactFormData } from '@/types';

if (!process.env.RESEND_API_KEY) {
  throw new Error('RESEND_API_KEY is not defined in environment variables');
}

const resend = new Resend(process.env.RESEND_API_KEY);

const ADMIN_EMAIL = 'tony@cosmicjs.com';
const FROM_EMAIL = 'tony@cosmicjs.com';

export async function sendContactEmail(data: ContactFormData): Promise<{ success: boolean; error?: string }> {
  try {
    // Send email to admin
    const adminEmailResult = await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: `New Contact Form Submission: ${data.subject}`,
      html: generateAdminEmailTemplate(data),
    });

    if (!adminEmailResult.data) {
      throw new Error('Failed to send admin email');
    }

    // Send confirmation email to user
    const userEmailResult = await resend.emails.send({
      from: FROM_EMAIL,
      to: data.email,
      subject: 'Thank you for contacting Culinary Journeys',
      html: generateConfirmationEmailTemplate(data.name),
    });

    if (!userEmailResult.data) {
      throw new Error('Failed to send confirmation email');
    }

    return { success: true };
  } catch (error) {
    console.error('Error sending emails:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error occurred' 
    };
  }
}

function generateAdminEmailTemplate(data: ContactFormData): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>New Contact Form Submission</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
          .content { background-color: #fff; padding: 20px; border: 1px solid #e9ecef; border-radius: 8px; }
          .field { margin-bottom: 15px; }
          .label { font-weight: bold; color: #495057; }
          .value { margin-top: 5px; padding: 10px; background-color: #f8f9fa; border-radius: 4px; }
          .message-content { white-space: pre-wrap; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>New Contact Form Submission</h2>
            <p>You have received a new message through the Culinary Journeys contact form.</p>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">Name:</div>
              <div class="value">${data.name}</div>
            </div>
            <div class="field">
              <div class="label">Email:</div>
              <div class="value">${data.email}</div>
            </div>
            <div class="field">
              <div class="label">Subject:</div>
              <div class="value">${data.subject}</div>
            </div>
            <div class="field">
              <div class="label">Message:</div>
              <div class="value message-content">${data.message}</div>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}

function generateConfirmationEmailTemplate(name: string): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Thank you for contacting us</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px; text-align: center; }
          .content { background-color: #fff; padding: 20px; border: 1px solid #e9ecef; border-radius: 8px; }
          .logo { font-size: 24px; font-weight: bold; color: #495057; margin-bottom: 10px; }
          .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #e9ecef; color: #6c757d; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="logo">🍳 Culinary Journeys</div>
            <h2>Thank you for reaching out!</h2>
          </div>
          <div class="content">
            <p>Dear ${name},</p>
            <p>Thank you for contacting Culinary Journeys! We have received your message and appreciate you taking the time to reach out to us.</p>
            <p>Our team will review your message and get back to you as soon as possible, typically within 24-48 hours.</p>
            <p>In the meantime, feel free to explore our latest culinary adventures and recipes on our blog.</p>
            <p>Best regards,<br>The Culinary Journeys Team</p>
            <div class="footer">
              <p>This is an automated confirmation email. Please do not reply to this message.</p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;
}