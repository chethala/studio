import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap } from 'lucide-react';

type EducationItem = {
  degree: string;
  institution: string;
  period: string;
};

type EducationProps = {
  education: EducationItem[];
};

export function Education({ education }: EducationProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Education</CardTitle>
      </CardHeader>
      <CardContent>
        {education.map((item, index) => (
          <div key={index} className="flex gap-4">
            <div className="mt-1">
              <GraduationCap className="w-5 h-5 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold">{item.degree}</p>
              <p className="text-sm text-muted-foreground">{item.institution}</p>
              <p className="text-xs text-muted-foreground">{item.period}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
