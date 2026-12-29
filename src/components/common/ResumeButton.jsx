import React from 'react';
import { Download, Loader2 } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

export function ResumeButton({
  label = 'Download Resume',
  variant = 'ghost',
  size = '',
  className = '',
}) {
  const { handleResumeDownload, checking } = useResume();
  return (
    <button
      type="button"
      onClick={handleResumeDownload}
      disabled={checking}
      className={`c-btn c-btn-${variant} ${size ? `c-btn-${size}` : ''} ${className}`.trim()}
    >
      {checking ? <Loader2 size={15} className="spin" /> : <Download size={15} />}
      <span>{label}</span>
    </button>
  );
}
