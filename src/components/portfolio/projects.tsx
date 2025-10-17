import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

type Project = {
  title: string;
  description: string;
  tags: string[];
  image: ImagePlaceholder;
};

type ProjectsProps = {
  projects: Project[];
};

export function Projects({ projects }: ProjectsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Projects</CardTitle>
        <CardDescription>A showcase of my work and experience.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        {projects.map((project) => (
          <div key={project.title} className="flex flex-col md:flex-row gap-4 border-b pb-6 last:border-b-0 last:pb-0">
            <div className="md:w-1/3 flex-shrink-0">
              <Image
                src={project.image.imageUrl}
                alt={project.image.description}
                data-ai-hint={project.image.imageHint}
                width={600}
                height={400}
                className="rounded-lg object-cover aspect-video w-full"
              />
            </div>
            <div className="md:w-2/3 space-y-2">
              <h3 className="font-semibold text-lg">{project.title}</h3>
              <p className="text-sm text-muted-foreground">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="outline">{tag}</Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
