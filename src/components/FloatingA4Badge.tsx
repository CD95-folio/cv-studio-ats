import React from 'react';
import { FillStatus, getFillReasonTooltip } from '../utils/cvHelpers';

interface FloatingA4BadgeProps {
  fillStatus: FillStatus;
  extraPagesCount: number;
  onClick: () => void;
}

export const FloatingA4Badge: React.FC<FloatingA4BadgeProps> = ({
  fillStatus,
  extraPagesCount,
  onClick,
}) => {
  const effectiveLevel =
    extraPagesCount > 0 || fillStatus.level === 'over'
      ? 'over'
      : fillStatus.level === 'warn'
        ? 'warn'
        : 'ok';

  const tooltip = getFillReasonTooltip(fillStatus, extraPagesCount);
  const displayPct = fillStatus.pct > 0 ? `${fillStatus.pct}%` : '--%';

  return (
    <div className="floating-a4-wrap no-print">
      <button
        type="button"
        id="floating-a4-badge"
        className={`floating-a4-badge ${effectiveLevel}`}
        onClick={onClick}
        aria-label={`Riempimento pagina A4: ${displayPct}. ${tooltip}`}
        aria-describedby="floating-a4-tooltip"
      >
        <span>{displayPct}</span>
      </button>
      <div id="floating-a4-tooltip" role="tooltip" className="floating-a4-tooltip">
        {tooltip}
      </div>
    </div>
  );
};
