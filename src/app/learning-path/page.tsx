import { LearningPathForm } from '@/components/learning/learning-path-form';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';

export default function LearningPathPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'learning-path-hero');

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
            <h2 className="text-3xl font-bold text-white font-headline">Your Personalized Learning Path</h2>
            <p className="text-lg text-slate-200">Let AI be your guide to achieving your career goals.</p>
          </div>
        </div>
      </Card>
      <LearningPathForm />
    </div>
  );
}
