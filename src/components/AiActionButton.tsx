interface AiActionButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  title?: string;
  className?: string;
}

export default function AiActionButton({
  children,
  onClick,
  disabled = false,
  loading = false,
  title,
  className = '',
}: AiActionButtonProps) {
  return (
    <button
      type="button"
      className={`btn-ai${loading ? ' loading' : ''} ${className}`.trim()}
      disabled={disabled || loading}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      title={title}
    >
      <span className="btn-ai-icon" aria-hidden="true">✦</span>
      <span className="btn-ai-text">{loading ? 'AI 生成中…' : children}</span>
    </button>
  );
}
