import Image from 'next/image';
import type { App } from '@/lib/apps-data';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { StatusIndicator } from './status-indicator';

interface AppCardProps {
  app: App;
}

export function AppCard({ app }: AppCardProps) {
  return (
    <a href={app.loc} target="_blank" rel="noopener noreferrer" className="block h-full group focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background rounded-lg">
      <Card className="h-full flex flex-col overflow-hidden bg-card/80 group-hover:bg-card group-hover:border-accent transition-all duration-300 group-hover:scale-105">
        <CardHeader className="flex flex-row items-start gap-4">
          <Image
            src={app.image}
            alt={`${app.title} icon`}
            width={64}
            height={64}
            className="rounded-lg border"
            data-ai-hint="app icon"
          />
          <div className="flex-1">
            <CardTitle className="text-lg font-headline">{app.title}</CardTitle>
            <CardDescription className="text-sm mt-1 line-clamp-3">{app.caption}</CardDescription>
          </div>
        </CardHeader>
        <div className="flex-grow" />
        <CardFooter>
          <StatusIndicator />
        </CardFooter>
      </Card>
    </a>
  );
}
