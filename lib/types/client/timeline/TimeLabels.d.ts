import { type ConversationDOM } from '../shared/conversationDom.ts';
import type { TimelineItem } from './TimelineBar.tsx';
/** 时间标签宿主 props。 */
export interface TimeLabelsProps {
    readonly scope: ConversationDOM;
    readonly items: readonly TimelineItem[];
    readonly dark: boolean;
}
/** 时间标签宿主（挂在 TimelineRoot 内）。 */
export declare function TimeLabels({ scope, items, dark }: TimeLabelsProps): import("react").JSX.Element;
