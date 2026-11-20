import type { PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots';
import type { NS } from '../locales.ts';
import type { OpenPluginVersions } from './AvailableUpdateBadge.tsx';
/** UiHost props（root 槽位运行时 + 词典 + 设置面板收藏 tab 的会话导航）。 */
export type UiHostProps = PropsRuntime<'shell.overlay'> & PropsLocale<typeof NS> & {
    /** 在主视图中打开指定会话。 */
    readonly openSession: (sessionId: string) => void;
    readonly openPluginVersions: OpenPluginVersions;
};
/**
 * 通用 UI 宿主组件。
 * @param props - 词典 + 会话导航。
 * @returns 各命令式 UI 的渲染宿主。
 */
export declare function UiHost({ t, useSessions, openSession, openPluginVersions }: UiHostProps): import("react").ReactPortal;
