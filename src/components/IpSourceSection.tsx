import { useState } from 'react';
import type { IpAdaptForm } from '../types';
import { applyMockParseToForm } from '../data/mockIpPlans';

type MaterialMode = 'upload' | 'paste';

interface IpSourceSectionProps {
  form: IpAdaptForm;
  onChange: (patch: Partial<IpAdaptForm>) => void;
}

export default function IpSourceSection({ form, onChange }: IpSourceSectionProps) {
  const [mode, setMode] = useState<MaterialMode>('upload');
  const [parsing, setParsing] = useState(false);
  const [summaryExpanded, setSummaryExpanded] = useState(true);

  const hasMaterial =
    Boolean(form.ip_file_name) || form.ip_material.trim().length >= 20;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onChange({
      ip_file_name: file.name,
      ip_material: '',
      parsed_summary: null,
      ip_name: '',
      ip_type: null,
      volume: null,
    });
    await runParse(file.name);
  };

  const runParse = async (fileName?: string | null) => {
    setParsing(true);
    await new Promise((r) => setTimeout(r, 900));
    onChange(applyMockParseToForm(fileName ?? form.ip_file_name));
    setParsing(false);
    setSummaryExpanded(true);
  };

  const handleParseClick = () => {
    if (!hasMaterial || parsing) return;
    runParse(form.ip_file_name);
  };

  const handlePasteChange = (text: string) => {
    onChange({
      ip_material: text,
      ip_file_name: null,
      parsed_summary: null,
      ip_name: '',
      ip_type: null,
      volume: null,
    });
  };

  const handleModeChange = (next: MaterialMode) => {
    setMode(next);
    if (next === 'upload' && form.ip_material && !form.ip_file_name) {
      onChange({
        ip_material: '',
        parsed_summary: null,
        ip_name: '',
        ip_type: null,
        volume: null,
      });
    }
    if (next === 'paste' && form.ip_file_name) {
      onChange({
        ip_file_name: null,
        parsed_summary: null,
        ip_name: '',
        ip_type: null,
        volume: null,
      });
    }
  };

  const parsedMeta =
    form.parsed_summary && form.ip_name
      ? [form.ip_name, form.ip_type, form.volume].filter(Boolean).join(' · ')
      : null;

  return (
    <div className="ip-source-section">
      <div className="pure-form-section-head ip-source-section-head">
        <h2 className="pure-form-label">IP 材料</h2>
        <span className="pure-form-required">必填</span>
        <span className="pure-form-hint">上传全文或粘贴节选，解析后自动识别名称与类型</span>
      </div>

      <div className="ip-material-panel">
        <div className="ip-material-tabs" role="tablist" aria-label="材料输入方式">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'upload'}
            className={`ip-material-tab${mode === 'upload' ? ' selected' : ''}`}
            onClick={() => handleModeChange('upload')}
          >
            上传文件
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'paste'}
            className={`ip-material-tab${mode === 'paste' ? ' selected' : ''}`}
            onClick={() => handleModeChange('paste')}
          >
            粘贴文本
          </button>
        </div>

        <div className="ip-material-body">
          {mode === 'upload' ? (
            <div className="ip-upload-zone ip-upload-zone-inline">
              <input
                type="file"
                id="ip-file-input"
                className="ip-upload-input"
                accept=".txt,.doc,.docx,.pdf"
                onChange={handleFileChange}
              />
              <label htmlFor="ip-file-input" className="ip-upload-label ip-upload-label-compact">
                {form.ip_file_name ? (
                  <>
                    <span className="ip-upload-text">已选择 {form.ip_file_name}</span>
                    <span className="ip-upload-hint">点击更换文件</span>
                  </>
                ) : (
                  <>
                    <span className="ip-upload-text">点击或拖拽上传 IP 全文</span>
                    <span className="ip-upload-hint">支持 txt、doc、pdf</span>
                  </>
                )}
              </label>
            </div>
          ) : (
            <textarea
              className="pure-form-textarea ip-paste-textarea-inline"
              placeholder="粘贴小说开篇、大纲或关键章节（至少 20 字）"
              value={form.ip_material}
              onChange={(e) => handlePasteChange(e.target.value)}
              rows={5}
            />
          )}
        </div>

        <div className="ip-material-footer">
          {parsing ? (
            <span className="ip-parse-status">正在解析 IP…</span>
          ) : form.parsed_summary ? (
            <button type="button" className="btn-ghost btn-sm" onClick={() => runParse(form.ip_file_name)}>
              重新解析
            </button>
          ) : (
            <button
              type="button"
              className="btn-sm"
              disabled={!hasMaterial}
              onClick={handleParseClick}
            >
              解析 IP
            </button>
          )}
          {!hasMaterial && !parsing && (
            <span className="pure-form-hint">请先提供 IP 材料</span>
          )}
        </div>
      </div>

      {parsedMeta && (
        <div className="ip-parsed-meta">
          <span className="ip-parsed-meta-label">已识别</span>
          <span className="ip-parsed-meta-value">{parsedMeta}</span>
        </div>
      )}

      {form.parsed_summary && (
        <div className="ip-summary-block">
          <button
            type="button"
            className={`pure-form-collapse-head ip-summary-head${summaryExpanded ? ' expanded' : ''}`}
            onClick={() => setSummaryExpanded((v) => !v)}
            aria-expanded={summaryExpanded}
          >
            <span className="pure-form-label">内容摘要</span>
            <span className="pure-form-hint">确认 AI 是否读对原著</span>
            <span className="pure-form-collapse-chevron" aria-hidden="true" />
          </button>
          {summaryExpanded && (
            <ul className="ip-summary-list">
              {form.parsed_summary.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
