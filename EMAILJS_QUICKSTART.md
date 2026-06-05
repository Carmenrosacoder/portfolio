# EmailJS Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Sign Up (1 minute)
```bash
👉 Go to https://dashboard.emailjs.com
✅ Sign up with email
✅ Verify your email
```

### Step 2: Get Credentials (2 minutes)

**Find Your Public Key:**
- Dashboard → Account → General
- Copy "Public Key"

**Create Email Service:**
- Dashboard → Email Services
- Click "Connect" → Choose Gmail/Outlook
- Complete authorization
- Copy "Service ID"

**Create Email Template:**
- Dashboard → Email Templates
- Click "Create Template"
- Name: `Contact Form Message`
- Use this template ID
- Copy "Template ID"

### Step 3: Configure Environment (1 minute)

Create `.env.local` in your project root:

```env
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
```

### Step 4: Test (1 minute)

```bash
npm run dev
# Navigate to Contact form
# Fill and submit
# Check your email!
```

## 📧 What Happens

1. User fills contact form
2. Form validates input
3. EmailJS sends email using your service
4. User sees success message
5. Email arrives in your inbox

## 🔑 Template Variables

The email template uses these variables (already configured):

```
{{from_name}}    → User's name
{{from_email}}   → User's email
{{subject}}      → Message subject  
{{message}}      → Message body
{{reply_to}}     → Reply-to address
```

## ✅ Features Included

- ✅ Form validation (email format, required fields)
- ✅ Loading spinner while sending
- ✅ Success/error messages
- ✅ Multi-language support (EN/ES)
- ✅ Auto-dismiss alerts
- ✅ Form reset on success

## 🆘 Troubleshooting

| Issue | Fix |
|-------|-----|
| "Email service not configured" | Restart dev server after `.env.local` |
| "Invalid email" | Check template ID is correct |
| "Failed to send" | Verify Service ID in EmailJS dashboard |
| Env vars not loading | Variables must start with `VITE_` |

## 📚 Files Created

```
├── src/components/Contact.tsx      (Updated with EmailJS)
├── .env.example                    (Template for env vars)
├── EMAILJS_SETUP.md               (Full setup guide)
└── .env.local                      (Create this with your keys)
```

## 💡 Pro Tips

- 🔒 Never commit `.env.local` to git
- 📧 Free tier: 200 emails/month
- ⏱️ Add rate limiting in production
- 🎨 Customize email template in EmailJS dashboard
- 🌐 Supports 30+ email services

---

Need help? Check EMAILJS_SETUP.md for detailed instructions!
