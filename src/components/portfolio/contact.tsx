import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

type ContactInfo = {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
};

type ContactProps = {
  contact: ContactInfo;
};

const ContactItem = ({ icon, text, href }: { icon: React.ReactNode, text: string, href: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary group-hover:bg-accent transition-colors">
      {icon}
    </div>
    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{text}</span>
  </a>
)

export function Contact({ contact }: ContactProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Contact</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <ContactItem icon={<Mail className="w-4 h-4" />} text={contact.email} href={`mailto:${contact.email}`} />
        <ContactItem icon={<Phone className="w-4 h-4" />} text={contact.phone} href={`tel:${contact.phone.replace(/\s/g, '')}`} />
        <ContactItem icon={<Linkedin className="w-4 h-4" />} text={contact.linkedin} href={`https://${contact.linkedin}`} />
        <ContactItem icon={<Github className="w-4 h-4" />} text={contact.github} href={`https://${contact.github}`} />
      </CardContent>
    </Card>
  );
}
