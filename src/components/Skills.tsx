import { Chip, Card, CardContent, CardHeader } from "@mui/material";
import CodeIcon from '@mui/icons-material/Code';
import PaletteIcon from '@mui/icons-material/Palette';
import BuildIcon from '@mui/icons-material/Build';
import TimelineIcon from '@mui/icons-material/Timeline';
import { useTranslation } from "react-i18next";

const skillCategories = [
  {
    title: "Frontend Technologies",
    icon: CodeIcon,
    skills: ["Angular", "Vue", "React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Next.js"]
  },
  {
    title: "Styling & Design",
    icon: PaletteIcon,
    skills: ["Tailwind CSS", "Sass/SCSS", "CSS Modules", "Styled Components", "Responsive Design", "Figma"]
  },
  {
    title: "Tools & Workflow",
    icon: BuildIcon,
    skills: ["Git", "GitHub", "VS Code", "npm/yarn", "Webpack", "Vite"]
  },
  {
    title: "Additional Skills",
    icon: TimelineIcon,
    skills: ["REST APIs", "State Management", "Performance Optimization", "Accessibility", "Testing", "Agile/Scrum"]
  }
];

export function Skills() {
  const { t } = useTranslation();

  return (
    <section className="py-20 px-4" id="skills">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">{t('skills.title')}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('skills.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader title={
                  <div>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg">{category.title}</h3>
                  </div>
                }>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Chip className="text-base" size="small" key={skillIndex} variant="outlined" label={skill}></Chip>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
