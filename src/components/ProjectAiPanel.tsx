import { useEffect, useRef, useState } from 'react';
import type { ChatMessage } from '../types';

export interface ProjectScopeOption {
  key: string;
  label: string;
}

interface ProjectAiPanelProps {
  title?: string;
  welcomeMessage: string;
  scopeOptions: ProjectScopeOption[];
  activeScopeKey: string | null;
  activeScopeLabel: string | null;
  loading?: boolean;
  scopeLabel?: string;
  inputPlaceholder?: string;
  compact?: boolean;
  onClose: () => void;
  onSubmit: (scopeKey: string, userPrompt: string) => Promise<void>;
}

export default function ProjectAiPanel({
  title = 'AI 灵感',
  welcomeMessage,
  scopeOptions,
  activeScopeKey,
  activeScopeLabel,
  loading = false,
  scopeLabel = '调整范围',
  inputPlaceholder = '描述修改想法…',
  compact = false,
  onClose,
  onSubmit,
}: ProjectAiPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', role: 'assistant', content: welcomeMessage },
  ]);
  const [input, setInput] = useState('');
  const [scope, setScope] = useState(scopeOptions[0]?.key ?? 'all');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeScopeKey) setScope(activeScopeKey);
  }, [activeScopeKey]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const scopeName =
    scopeOptions.find((o) => o.key === scope)?.label ??
    activeScopeLabel ??
    '当前项';

  const handleSend = async () => {
    const text = input.trim();
    const userContent = text
      ? `调整「${scopeName}」：${text}`
      : `重新生成「${scopeName}」`;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', content: userContent },
    ]);
    setInput('');

    try {
      await onSubmit(scope, text);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: text
            ? `已按你的想法更新「${scopeName}」，请在左侧编辑区查看。`
            : `「${scopeName}」已重新生成。`,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: `e-${Date.now()}`, role: 'system', content: '生成失败，请稍后重试。' },
      ]);
    }
  };

  return (
    <aside
      className={`synopsis-ai-panel chat-panel${compact ? ' synopsis-ai-panel-compact' : ''}`}
      aria-label={`${title}对话`}
    >
      <header className="synopsis-ai-panel-header">
        <div className="synopsis-ai-panel-title">
          <span className="btn-ai-icon" aria-hidden="true">✦</span>
          <span>{title}</span>
        </div>
        <button type="button" className="btn-sm" onClick={onClose}>收起</button>
      </header>

      <div className="chat-messages synopsis-ai-messages">
        {messages.map((m) => (
          <div key={m.id} className={`chat-msg ${m.role}`}>{m.content}</div>
        ))}
        {loading && <div className="chat-msg system">正在生成中…</div>}
        <div ref={messagesEndRef} />
      </div>

      <div className="synopsis-ai-compose">
        <div className="synopsis-ai-scope-row">
          <span className="synopsis-ai-scope-label">{scopeLabel}</span>
          <div className="synopsis-ai-scope-chips" role="listbox" aria-label={scopeLabel}>
            {scopeOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="option"
                aria-selected={scope === opt.key}
                className={`synopsis-ai-scope-chip${scope === opt.key ? ' selected' : ''}`}
                disabled={loading}
                onClick={() => setScope(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="chat-input-row synopsis-ai-input-row">
          <textarea
            className="chat-input synopsis-ai-input"
            rows={2}
            placeholder={inputPlaceholder}
            value={input}
            disabled={loading}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (!loading) handleSend();
              }
            }}
          />
          <button
            type="button"
            className="btn-primary synopsis-ai-send"
            disabled={loading}
            onClick={handleSend}
          >
            发送
          </button>
        </div>
      </div>
    </aside>
  );
}
