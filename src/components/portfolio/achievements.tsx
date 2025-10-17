import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award } from 'lucide-react';

type AchievementItem = {
  title: string;
  description: string;
};

type AchievementsProps = {
  achievements: AchievementItem[];
};

export function Achievements({ achievements }: AchievementsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Achievements</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {achievements.map((item, index) => (
          <div key={index} className="flex gap-4">
            <div className="mt-1">
              <Award className="w-5 h-5 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
