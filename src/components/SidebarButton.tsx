type SidebarButtonProps = {
  label: string;
  shortcut?: string;
  onClick: () => void;
};

export function SidebarButton({
  label,
  shortcut,
  onClick,
}: SidebarButtonProps) {
  return (
    <div>
      <button
        class="text-center text-3xl font-semibold bg-blue-400 p-4 rounded-lg m-4 border-blue-600 border-2 hover:bg-blue-500 hover:border-blue-700 transition-colors"
        onClick={onClick}
        accessKey={shortcut}
      >
        {label} {shortcut && <>({shortcut})</>}
      </button>
    </div>
  );
}
