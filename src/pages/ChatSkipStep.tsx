interface ChatSkipStepProps {
  onBack: () => void;
}

export default function ChatSkipStep({ onBack }: ChatSkipStepProps) {
  return (
    <div className="chat-skip-page">
      <h2>有什么想法，告诉我</h2>
      <p>熟手模式：跳过表单，直接进入 V0.1 纯对话（本 Mock 仅占位）</p>
      <div className="form-card" style={{ maxWidth: 560, width: '100%' }}>
        <textarea
          className="form-textarea"
          placeholder="输入消息…"
          style={{ minHeight: 80 }}
        />
      </div>
      <div style={{ marginTop: 20 }}>
        <button type="button" className="btn-ghost" onClick={onBack}>
          ← 返回选题策划表单
        </button>
      </div>
    </div>
  );
}
