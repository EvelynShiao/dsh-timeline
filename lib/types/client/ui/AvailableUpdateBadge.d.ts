export type OpenPluginVersions = (closePanel: () => void) => void;
export declare function AvailableUpdateBadge({ label, title, onClick, compact, dark }: {
    readonly label: string;
    readonly title: string;
    readonly onClick: () => void;
    readonly compact?: boolean;
    readonly dark?: boolean;
}): import("react").JSX.Element | null;
