import { Button, Card, CardContent, CardHeader, OutlinedInput, InputLabel, Alert, CircularProgress } from "@mui/material";
import { Mail, Place, Phone } from '@mui/icons-material';
import { alpha } from "@mui/material/styles";
import theme from "../theme";
import { useTranslation } from "react-i18next";
import { useRef, useState } from "react";
import emailjs from '@emailjs/browser';

// Initialize EmailJS with your public key
// Get your public key from: https://dashboard.emailjs.com/admin
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';

if (EMAILJS_PUBLIC_KEY) {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function Contact() {
  const { t } = useTranslation();
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      setAlert({
        type: 'error',
        message: 'Please fill in all required fields',
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setAlert({
        type: 'error',
        message: 'Please enter a valid email address',
      });
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
      setAlert({
        type: 'error',
        message: 'Email service is not configured. Please check your environment variables.',
      });
      return;
    }

    setLoading(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject || 'New Message',
          message: formData.message,
          reply_to: formData.email,
        }
      );

      setAlert({
        type: 'success',
        message: t('contact.success'),
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });

      // Clear alert after 5 seconds
      setTimeout(() => setAlert(null), 5000);
    } catch (error) {
      console.error('Email send error:', error);
      setAlert({
        type: 'error',
        message: t('contact.error'),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4 bg-muted" id="contact">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">{t('contact.title')}</h2>
          <p className="text-xl text-muted-foreground">
            {t('contact.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center">
            <CardHeader title={
              <div>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h4>Email</h4>
              </div>
            }>

            </CardHeader>
            <CardContent>
              <a href="mailto:carmen.arias@example.com" className="hover:text-primary transition-colors text-muted-foreground">
                carmen.arias@example.com
              </a>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader title={
              <div>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h4>Phone</h4>
              </div>
            }>

            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">+34 613698959</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader title={<div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Place className="w-6 h-6 text-primary" />
              </div>
              <h4>Location</h4>
            </div>}>

            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Madrid - Spain</p>
            </CardContent>
          </Card>
        </div>

        <Card sx={{
          "&:hover": {
            borderColor: alpha(theme.palette.primary.main, 0.2),
          },
        }} className="mt-12">
          <CardHeader title={
            <div>
              <h3>{t('contact.form.title')}</h3>
              <p className="text-muted-foreground">{t('contact.form.description')}</p>
            </div>
          }>
          </CardHeader>
          <CardContent>
            {alert && (
              <Alert severity={alert.type} sx={{ mb: 3 }} onClose={() => setAlert(null)}>
                {alert.message}
              </Alert>
            )}
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <InputLabel htmlFor="name">{t('contact.form.name')}</InputLabel>
                  <OutlinedInput
                    id="name"
                    placeholder="Your name"
                    fullWidth={true}
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={loading}
                  />
                </div>
                <div className="space-y-2">
                  <InputLabel htmlFor="email">{t('contact.form.email')}</InputLabel>
                  <OutlinedInput
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    fullWidth={true}
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <InputLabel htmlFor="subject">Subject</InputLabel>
                <OutlinedInput
                  id="subject"
                  placeholder="Project inquiry"
                  fullWidth={true}
                  value={formData.subject}
                  onChange={handleInputChange}
                  disabled={loading}
                />
              </div>

              <div className="space-y-2">
                <InputLabel htmlFor="message">{t('contact.form.message')}</InputLabel>
                <OutlinedInput
                  id="message"
                  placeholder="Tell me about your project..."
                  multiline
                  minRows={3}
                  fullWidth
                  value={formData.message}
                  onChange={handleInputChange}
                  disabled={loading}
                />
              </div>

              <Button
                type="submit"
                size="large"
                variant="contained"
                className="w-full"
                disabled={loading}
                sx={{
                  position: 'relative',
                  '&:disabled': {
                    opacity: 0.7,
                  }
                }}
              >
                {loading ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CircularProgress size={20} color="inherit" />
                    {t('contact.form.sending')}
                  </div>
                ) : (
                  t('contact.form.send')
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
