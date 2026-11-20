import type { Context as ClientContext } from '@deepseek-ai/cordis';
export declare function bindUpdateCheck(ctx: ClientContext): void;
/** 各入口共享 npm 最新版检测结果。 */
export declare function useAvailableUpdate(): string | null;
export declare function useUnseenUpdate(): string | null;
export declare function markUpdateSeen(version: string): void;
