import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BadgeCheck } from 'lucide-react';

type CertificationItem = {
  name: string;
  issuer: string;
  date: string;
};

type CertificationsProps = {
  certifications: CertificationItem[];
};

export function Certifications({ certifications }: CertificationsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Certifications</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {certifications.map((item, index) => (
          <div key={index} className="flex gap-4">
            <div className="mt-1">
              <BadgeCheck className="w-5 h-5 text-muted-foreground" />
            </div>
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-muted-foreground">{item.issuer}</p>
              <p className="text-xs text-muted-foreground">{item.date}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
