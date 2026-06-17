import type { IpAdaptForm } from '../types';

export function validateIpAdaptForm(form: IpAdaptForm): string | null {
  if (!form.ip_file_name && !form.ip_material.trim()) {
    return '请上传 IP 材料或粘贴文本内容';
  }
  if (!form.parsed_summary) return '请先解析 IP 材料';
  if (!form.ip_name.trim() || !form.ip_type) {
    return 'IP 解析未完成，请重新解析';
  }
  if (!form.audience) return '请选择目标受众';
  if (form.strategy.length === 0) return '请至少选择 1 项改编策略';
  if (form.keep_elements.length === 0) return '请至少选择 1 项保留 IP 元素';
  if (form.focus_elements.length === 0) return '请至少选择 1 项改编侧重';
  return null;
}
