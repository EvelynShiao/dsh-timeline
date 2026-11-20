import type { TranslateNS } from '@deepseek-ai/dsh-client-ui-slots';
import type { NS } from '../locales.ts';
type T = TranslateNS<typeof NS>;
/** 命令式 API（原 window.changelogModal）。 */
export declare const changelogModal: {
    show(): void;
};
/**
 * 弹窗宿主（挂在 UiHost 下）。
 * @param props - 词典。
 * @returns 打开时渲染弹窗，否则 null。
 */
export declare function ChangelogHost({ t }: {
    readonly t: T;
}): import("react").JSX.Element | null;
export {};
