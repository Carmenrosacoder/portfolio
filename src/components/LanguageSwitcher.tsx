import { useTranslation } from 'react-i18next';
import { Button } from '@mui/material';

export const LanguageSwitcher = () => {
    const { i18n } = useTranslation();

    const toggleLanguage = () => {
        const newLanguage = i18n.language === 'en' ? 'es' : 'en';
        i18n.changeLanguage(newLanguage);
    };

    return (
        <Button
            onClick={toggleLanguage}
            variant="text"
            sx={{
                textTransform: 'none',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'inherit',
                '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.04)',
                },
            }}
        >
            {i18n.language === 'en' ? 'ES' : 'EN'}
        </Button>
    );
};
