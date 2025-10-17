import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, Compass, Film, GraduationCap, BookMarked, BrainCircuit, Linkedin } from 'lucide-react';
import type { LucideProps } from 'lucide-react';

type Resource = {
  title: string;
  type: string;
  url: string;
  category: string;
  icon: string;
};

const iconMap: { [key: string]: React.ElementType<LucideProps> } = {
  compass: Compass,
  film: Film,
  'graduation-cap': GraduationCap,
  'book-marked': BookMarked,
  'brain-circuit': BrainCircuit,
  linkedin: Linkedin,
};


export function ResourceCard({ resource }: { resource: Resource }) {
  const Icon = iconMap[resource.icon] || Compass;

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow bg-card">
      <CardHeader>
        <div className="flex items-start gap-4 mb-2">
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-secondary">
               <Icon className="w-5 h-5 text-secondary-foreground" />
            </div>
            <div className="flex-grow">
              <CardTitle className="text-base leading-tight font-headline">{resource.title}</CardTitle>
              <CardDescription className="mt-1">{resource.type}</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <Badge variant="outline">{resource.category}</Badge>
        <Link href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm font-medium text-primary hover:underline">
          View <ArrowUpRight className="ml-1 w-4 h-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}
