import { Chip, Button, Card, CardActions, CardContent, CardHeader } from "@mui/material";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import GitHubIcon from "@mui/icons-material/GitHub";
import ExternalICon from "@mui/icons-material/LinkedIn";
import { useTranslation } from "react-i18next";

// Import the image
import proyecto1 from '../assets/proyecto1.jpeg';

const projects = [
  {
    title: "Herramienta basada en datos para reclutamiento IT",
    description: "Usando herramienta D3.js.Visualización de datos complejos de candidatos para facilitar la toma de decisiones.",
    image: proyecto1,
    tags: ["Vue.js", "D3.js", "OAuth", "GeoJSON", "TopoJSON"],
    github: "#",
    demo: "#"
  },
  {
    title: "Mobile Fitness App",
    description: "Track workouts, nutrition, and progress with this intuitive mobile-first web app featuring real-time updates.",
    image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzYxNTMwMDMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["React Native", "Firebase", "TypeScript"],
    github: "#",
    demo: "#"
  },
  {
    title: "Web Platform WordPress",
    description: "Collaborative project management tool with real-time updates, drag-and-drop, and team features.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYxNTI5NTM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    tags: ["Next.js", "Tailwind CSS", "Supabase"],
    github: "#",
    demo: "https://josecarlosyamagoshi.com/"
  }
];

export function Projects() {
  const { t } = useTranslation();

  return (
    <section className="py-20 px-4 bg-muted/20" id="projects">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">{t('projects.title')}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('projects.description')}
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow h-full flex flex-col pb-4">
              <div className="aspect-video w-full overflow-hidden bg-muted">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader
                title={project.title}
                titleTypographyProps={{ className: "line-clamp-1 min-h-[3.5rem]" }}
              />
              <CardContent className="flex-grow">
                <p className="text-muted-foreground line-clamp-3 mb-4 min-h-[4.5rem]">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Chip key={tagIndex} label={tag} size="small" color="primary" variant="outlined" />
                  ))}
                </div>
              </CardContent>
              <CardActions className="gap-2">
                <Button variant="outlined" size="small" className="gap-2">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <GitHubIcon className="w-4 h-4 pr-1" />
                    Code
                  </a>
                </Button>
                <Button variant="contained" size="small" className="gap-2">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalICon className="w-4 h-4 pr-1" />
                    Demo
                  </a>
                </Button>
              </CardActions>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
