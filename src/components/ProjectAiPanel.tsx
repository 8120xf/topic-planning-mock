import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChatMessage } from '../types';
import type { ProjectMentionOption } from '../constants/projectMentions';

export interface ProjectScopeOption {
  key: string;
  label: string;
}

interface ProjectAiPanelProps {
  title?: string;
  welcomeMessage: string;
  scopeOptions: ProjectScopeOption[];
  activeScopeKey?: string | null;
  activeScopeLabel?: string | null;
  /** 仅梗概字段聚焦时同步 AI 范围与提示；人物/分集/正文点击不触发 */
  syncFocusFromEditor?: boolean;
  mentionOptions?: ProjectMentionOption[];
  loading?: boolean;
  scopeLabel?: string;
  inputPlaceholder?: string;
  onClose: () => void;
  onSubmit: (scopeKey: string, userPrompt: string, mentionKeys: string[]) => Promise<void>;
}

function TypingIndicator() {
  return (
    <div className="synopsis-ai-typing" aria-live="polite" aria-label="AI 正在生成">
      <span className="synopsis-ai-typing-orb" aria-hidden="true">✦</span>
      <span className="synopsis-ai-typing-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
    </div>
  );
}

export default function ProjectAiPanel({
  title = 'AI 灵感',
  welcomeMessage,
  scopeOptions,
  activeScopeKey = null,
  activeScopeLabel = null,
  syncFocusFromEditor = false,
  mentionOptions = [],
  loading = false,
  scopeLabel = '调整范围',
  inputPlaceholder = '描述修改想法…',
  onClose,
  onSubmit,
}: ProjectAiPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', role: 'assistant', content: welcomeMessage },
  ]);
  const [input, setInput] = useState('');
  const [scope, setScope] = useState(scopeOptions[0]?.key ?? 'all');
  const [mentions, setMentions] = useState<ProjectMentionOption[]>([]);
  const [mentionOpen, setMentionOpen] = useState(false);
  const [mentionQuery, setMentionQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const prevScopeKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!syncFocusFromEditor || !activeScopeKey) return;
    setScope(activeScopeKey);
  }, [activeScopeKey, syncFocusFromEditor]);

  useEffect(() => {
    setMessages([{ id: 'welcome', role: 'assistant', content: welcomeMessage }]);
    setMentions([]);
    setInput('');
    setScope(scopeOptions[0]?.key ?? 'all');
  }, [welcomeMessage, scopeOptions]);

  useEffect(() => {
    if (!syncFocusFromEditor || !activeScopeKey || !activeScopeLabel) return;
    if (prevScopeKeyRef.current === activeScopeKey) return;
    prevScopeKeyRef.current = activeScopeKey;
    setScope(activeScopeKey);
    setMessages((prev) => [
      ...prev,
      {
        id: `focus-${activeScopeKey}`,
        role: 'system',
        content: `已聚焦「${activeScopeLabel}」，可直接描述修改想法。`,
      },
    ]);
  }, [activeScopeKey, activeScopeLabel, syncFocusFromEditor]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const filteredMentions = useMemo(() => {
    const q = mentionQuery.trim().toLowerCase();
    const picked = new Set(mentions.map((m) => m.key));
    return mentionOptions.filter(
      (opt) =>
        !picked.has(opt.key) &&
        (!q || opt.label.toLowerCase().includes(q) || opt.key.toLowerCase().includes(q)),
    );
  }, [mentionOptions, mentionQuery, mentions]);

  const scopeName =
    scopeOptions.find((o) => o.key === scope)?.label ??
    (syncFocusFromEditor ? activeScopeLabel : null) ??
    '当前项';

  const mentionSummary = mentions.map((m) => `@${m.label}`).join(' ');

  const handleInputChange = (value: string) => {
    setInput(value);
    const atMatch = value.match(/@([^\s@]*)$/);
    if (atMatch && mentionOptions.length > 0) {
      setMentionQuery(atMatch[1]);
      setMentionOpen(true);
    } else {
      setMentionOpen(false);
      setMentionQuery('');
    }
  };

  const addMention = (opt: ProjectMentionOption) => {
    setMentions((prev) => (prev.some((m) => m.key === opt.key) ? prev : [...prev, opt]));
    setInput((prev) => prev.replace(/@([^\s@]*)$/, '').trimEnd());
    setMentionOpen(false);
    setMentionQuery('');
    inputRef.current?.focus();
  };

  const removeMention = (key: string) => {
    setMentions((prev) => prev.filter((m) => m.key !== key));
  };

  const handleSend = async () => {
    const text = input.trim();
    if (!text && mentions.length === 0) return;

    const targetLabel = mentionSummary
      ? `${mentionSummary} · ${scopeName}`
      : scopeName;
    const userContent = text
      ? `调整「${targetLabel}」：${text}`
      : `重新生成「${targetLabel}」`;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', content: userContent },
    ]);
    setInput('');
    const sentMentions = mentions.map((m) => m.key);
    setMentions([]);
    setMentionOpen(false);

    try {
      await onSubmit(scope, text, sentMentions);
      const replyTarget = mentionSummary || scopeName;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: text
            ? `已按你的想法更新「${replyTarget}」，请在左侧编辑区查看。`
            : `「${replyTarget}」已重新生成，左侧内容已同步。`,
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
      className={`synopsis-ai-panel chat-panel${loading ? ' synopsis-ai-panel-busy' : ''}`}
      aria-label={`${title}对话`}
    >
      <div className="synopsis-ai-panel-glow" aria-hidden />

      <header className="synopsis-ai-panel-header">
        <div className="synopsis-ai-panel-title">
          <span className={`synopsis-ai-panel-icon${loading ? ' pulsing' : ''}`} aria-hidden="true">
            ✦
          </span>
          <div className="synopsis-ai-panel-title-text">
            <span>{title}</span>
            {syncFocusFromEditor && activeScopeLabel && (
              <span className="synopsis-ai-panel-focus">聚焦 · {activeScopeLabel}</span>
            )}
          </div>
        </div>
        <button type="button" className="btn-sm" onClick={onClose}>收起</button>
      </header>

      <div className="chat-messages synopsis-ai-messages">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`synopsis-ai-msg synopsis-ai-msg-${m.role}${m.id === 'welcome' ? ' synopsis-ai-msg-welcome' : ''}`}
          >
            {m.role === 'assistant' && (
              <span className="synopsis-ai-msg-avatar" aria-hidden="true">✦</span>
            )}
            <div className={`synopsis-ai-msg-bubble chat-msg ${m.role}`}>{m.content}</div>
          </div>
        ))}
        {loading && <TypingIndicator />}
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

        {mentions.length > 0 && (
          <div className="synopsis-ai-mention-chips" aria-label="已选维度">
            {mentions.map((m) => (
              <span key={m.key} className="synopsis-ai-mention-chip">
                @{m.label}
                <button
                  type="button"
                  className="synopsis-ai-mention-chip-remove"
                  aria-label={`移除 ${m.label}`}
                  disabled={loading}
                  onClick={() => removeMention(m.key)}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="chat-input-row synopsis-ai-input-row">
          <div className="synopsis-ai-input-wrap">
            {mentionOpen && filteredMentions.length > 0 && (
              <ul className="synopsis-ai-mention-menu" role="listbox" aria-label="选择优化维度">
                {filteredMentions.map((opt) => (
                  <li key={opt.key}>
                    <button
                      type="button"
                      role="option"
                      className="synopsis-ai-mention-menu-item"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => addMention(opt)}
                    >
                      @{opt.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <textarea
              ref={inputRef}
              className="chat-input synopsis-ai-input"
              rows={2}
              placeholder={
                mentionOptions.length > 0
                  ? `${inputPlaceholder}（输入 @ 指定维度）`
                  : inputPlaceholder
              }
              value={input}
              disabled={loading}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (!loading) handleSend();
                }
                if (e.key === 'Escape') setMentionOpen(false);
              }}
            />
            {mentionOptions.length > 0 && (
              <button
                type="button"
                className="synopsis-ai-mention-trigger"
                aria-label="插入 @ 维度"
                disabled={loading}
                onClick={() => {
                  setMentionOpen(true);
                  setMentionQuery('');
                  setInput((prev) => (prev.endsWith('@') || prev.endsWith('@ ') ? prev : `${prev}@`));
                  inputRef.current?.focus();
                }}
              >
                @
              </button>
            )}
          </div>
          <button
            type="button"
            className="btn-primary synopsis-ai-send"
            disabled={loading}
            onClick={handleSend}
            aria-label="发送"
          >
            ↑
          </button>
        </div>
      </div>
    </aside>
  );
}
