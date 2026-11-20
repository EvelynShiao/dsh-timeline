import { type RefObject } from 'react';
export interface ConversationDOM {
    readonly flow: HTMLElement;
    readonly scroll: HTMLElement;
}
export declare function findMessageElement(flow: HTMLElement, key: string): HTMLElement | null;
export declare function findConversationDOM(anchor: Element | null, messageKey?: string): ConversationDOM | null;
export declare function ownsConversationDOM(anchor: Element | null, scope: ConversationDOM): boolean;
export declare function useConversationDOM(anchor: RefObject<HTMLElement>): ConversationDOM | null;
