# EmailJS Integration Guide

This project uses **EmailJS** to send contact form emails without a backend server.

## Setup Instructions

### 1. Create an EmailJS Account

1. Go to [EmailJS Dashboard](https://dashboard.emailjs.com)
2. Sign up for a free account
3. Verify your email address

### 2. Get Your Credentials

You'll need three pieces of information:

#### **Public Key**
1. Go to Dashboard → Account → General
2. Copy your **Public Key** (looks like: `abc123def456ghi789`)

#### **Service ID**
1. Go to Dashboard → Email Services
2. Connect your email service (Gmail, Outlook, etc.)
3. Copy your **Service ID** (e.g., `service_abc123def456`)

#### **Template ID**
1. Go to Dashboard → Email Templates
2. Create a new template with these variables:
   - `from_name` - User's name
   - `from_email` - User's email
   - `subject` - Email subject
   - `message` - Email message
   - `reply_to` - Reply-to email
3. Copy your **Template ID** (e.g., `template_abc123def456`)

### 3. Create Environment Variables

Create a `.env.local` file in your project root:

```env
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
```

**⚠️ Important:** Never commit this file to version control. Add it to `.gitignore`:

```gitignore
.env.local
```

### 4. Update Translation Strings

Add these keys to your i18n files (`en.json` and `es.json`):

**en.json:**
```json
{
  "contact": {
    "send": "Send Message",
    "sending": "Sending...",
    "success": "Message sent successfully!",
    "error": "Failed to send message. Please try again."
  }
}
```

**es.json:**
```json
{
  "contact": {
    "send": "Enviar Mensaje",
    "sending": "Enviando...",
    "success": "¡Mensaje enviado exitosamente!",
    "error": "Error al enviar el mensaje. Por favor, inténtelo de nuevo."
  }
}
```

### 5. Test the Contact Form

1. Start your dev server: `npm run dev`
2. Navigate to the contact section
3. Fill out and submit the form
4. Check your email to see the message!

## How It Works

The contact form in `src/components/Contact.tsx`:

1. **Collects form data** (name, email, subject, message)
2. **Validates** the input (email format, required fields)
3. **Sends via EmailJS** using your configured service
4. **Shows success/error alerts** to the user
5. **Resets the form** on successful submission

## Features

✅ **Form Validation**
- Email format validation
- Required field checking

✅ **Loading State**
- Shows loading spinner while sending
- Disables form inputs during submission

✅ **User Feedback**
- Success message on completion
- Error message on failure
- Auto-dismiss alerts after 5 seconds

✅ **Localization**
- All messages support multiple languages (EN/ES)
- Displays in user's selected language

## Email Template Example

When setting up your template in EmailJS, use this structure:

```html
<h2>New Contact Message</h2>

<p><strong>From:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Subject:</strong> {{subject}}</p>

<h3>Message:</h3>
<p>{{message}}</p>

<hr>
<p><em>This is an automated message from your portfolio website.</em></p>
```

## Troubleshooting

### "Email service is not configured"
- Check that all environment variables are set correctly
- Restart your dev server after adding `.env.local`
- Verify the values don't have extra spaces

### "Invalid email"
- Make sure the email template ID is correct
- Check that the service is properly connected in EmailJS dashboard
- Verify email is enabled for that service

### "Failed to send message"
- Check browser console for error details
- Verify your Public Key is correct
- Ensure the email service is active in EmailJS dashboard
- Check that your free tier hasn't hit rate limits

### Environment Variables Not Loading
- Restart the dev server after creating/modifying `.env.local`
- Variables must start with `VITE_` to be exposed in the frontend

## Free Tier Limits

EmailJS free tier includes:
- ✅ Up to 200 emails/month
- ✅ Unlimited email templates
- ✅ Multiple email services
- ✅ Full API access

## Additional Resources

- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [EmailJS GitHub](https://github.com/emailjs-com/emailjs-sdk)
- [Contact Form Best Practices](https://www.smashingmagazine.com/2018/09/inline-validation-web-forms-ux/)

## Security Notes

- ⚠️ Never expose your Service ID or Template ID in the codebase
- ⚠️ The Public Key is safe to expose (it's meant to be public)
- ✅ Use environment variables for all sensitive data
- ✅ Validate inputs on both frontend and backend
- ✅ Consider rate limiting for production use
