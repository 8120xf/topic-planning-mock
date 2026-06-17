interface AiPromptFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export default function AiPromptField({
  value,
  onChange,
  placeholder = '描述你想怎么改，例如：男主改成外卖员，冲突再狠一点',
  rows = 2,
}: AiPromptFieldProps) {
  return (
    <div className="ai-prompt-field">
      <label className="ai-prompt-label">优化想法（选填）</label>
      <textarea
        className="pure-form-textarea ai-prompt-input"
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
