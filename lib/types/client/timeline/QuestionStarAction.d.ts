import type { TranslateNS } from '@deepseek-ai/dsh-client-ui-slots';
import type { NS } from '../locales.ts';
import type { TimelineItem } from './TimelineBar.tsx';
import type { StarRecord } from './store.ts';
interface QuestionStarActionProps {
    readonly items: readonly TimelineItem[];
    readonly starred: Readonly<Record<string, StarRecord>>;
    readonly onStar: (item: TimelineItem, title: string, folderId: string) => void;
    readonly onUnstar: (item: TimelineItem) => void;
    readonly t: TranslateNS<typeof NS>;
}
/** Entry for saving a question while the timeline is turned off. */
export declare function QuestionStarAction({ items, starred, onStar, onUnstar, t }: QuestionStarActionProps): import("react").JSX.Element;
export {};
