import Button from "@mui/material/Button";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import { useTranslation } from 'react-i18next';

export function Hero() {
  const { t } = useTranslation();

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-7xl lg:text-8xl">
            {t('hero.greeting')} <span className="text-primary">Carmen Arias</span>
          </h1>
          <p className="text-2xl md:text-3xl text-muted-foreground">
            {t('hero.subtitle')}
          </p>
        </div>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          {t('hero.description')}
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {/* Botón principal */}
          <Button
            variant="contained"
            size="large"
            startIcon={<EmailIcon className="w-5 h-5" />}
          >
            Get in Touch
          </Button>

          {/* Botón secundario */}
          <Button
            variant="outlined"
            size="large"
            endIcon={<ArrowDownwardIcon className="w-5 h-5" />}
          >
            View My Work
          </Button>
        </div>

        {/* Íconos sociales */}
        <div className="flex justify-center gap-4 pt-4">
          <Button
            variant="text"
            size="small"
            component="a"
            href="https://github.com/tu-repo"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon />
          </Button>
          <Button
            variant="text"
            size="small"
            component="a"
            href="https://www.linkedin.com/in/carmenrosa-arias/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon />
          </Button>
          <Button
            variant="text"
            size="small"
            component="a"
            href="mailto:parias2970@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <EmailIcon className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
