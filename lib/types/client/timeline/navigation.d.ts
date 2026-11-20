import { type ConversationDOM } from '../shared/conversationDom.ts';
interface QuestionTarget extends ConversationDOM {
    readonly row: HTMLElement;
}
export declare function findQuestionTarget(anchor: Element | null, key: string): QuestionTarget | null;
export declare function navigateToQuestion(anchor: () => Element | null, key: string, signal: AbortSignal): Promise<boolean>;
export {};
