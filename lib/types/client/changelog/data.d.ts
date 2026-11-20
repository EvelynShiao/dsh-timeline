/**
 * Changelog 数据与已读状态（移植原 global/changelog-modal/changelog.js +
 * chrome.storage 的已读版本存储）。
 * 发布更新日志时修改 CHANGELOG_DATA 的 id 和条目。
 */
/** 双语条目（原 features/improvements 项）。 */
export interface ChangelogItem {
    readonly zh: string;
    readonly en: string;
}
/** 更新内容（原 CHANGELOG_DATA）。 */
export declare const CHANGELOG_DATA: {
    id: string;
    /** 'manual' 由设置页版本号打开，'popup' 自动打开未读更新日志。 */
    displayMode: "manual" | "popup";
    features: readonly ChangelogItem[];
    improvements: readonly ChangelogItem[];
};
/** 本地更新日志的已读状态。 */
export declare const changelogReadStore: {
    isUnread(): boolean;
    /** 标记当前版本已读（原 _markAsRead）。 */
    markAsRead(): void;
};
