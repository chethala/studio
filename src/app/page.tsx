import { portfolioData } from '@/lib/data';
import { Summary } from '@/components/portfolio/summary';
import { Skills } from '@/components/portfolio/skills';
import { Projects } from '@/components/portfolio/projects';
import { Education } from '@/components/portfolio/education';
import { Achievements } from '@/components/portfolio/achievements';
import { Certifications } from '@/components/portfolio/certifications';
import { Contact } from '@/components/portfolio/contact';

export default function PortfolioPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Summary 
          initialSummary={portfolioData.summary} 
          education={portfolioData.education}
          achievements={portfolioData.achievements}
          certifications={portfolioData.certifications}
          skills={portfolioData.skills}
        />
        <Skills skills={portfolioData.skills} />
        <Projects projects={portfolioData.projects} />
      </div>
      <div className="lg:col-span-1 space-y-6">
        <Contact contact={portfolioData.contact} />
        <Education education={portfolioData.education} />
        <Achievements achievements={portfolioData.achievements} />
        <Certifications certifications={portfolioData.certifications} />
      </div>
    </div>
  );
}
