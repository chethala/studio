import { resources } from '@/lib/data';
import { ResourceCard } from '@/components/resources/resource-card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ResourcesPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'resources-hero');

  return (
    <div className="space-y-6">
       <Card className="overflow-hidden">
        <div className="relative h-48 w-full">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              data-ai-hint={heroImage.imageHint}
              fill
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <h2 className="text-3xl font-bold text-white font-headline">Resource Repository</h2>
            <p className="text-lg text-slate-200">Curated materials to help you on your journey.</p>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Learning Resources</CardTitle>
          <CardDescription>A collection of useful articles, courses, and tutorials.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource, index) => (
            <ResourceCard key={index} resource={resource} />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
