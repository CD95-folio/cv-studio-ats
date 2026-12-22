import React, { useEffect, useRef } from 'react';

interface EditableHtmlBlockProps {
  id?: string;
  className?: string;
  initialHtml: string;
  editMode: boolean;
  as?: 'div' | 'p' | 'ul';
  onInput?: () => void;
}

/**
 * Uncontrolled contentEditable container: populates initialHtml once on mount
 * so React re-renders (fill meter updates, editMode toggles) never reset edits.
 */
export const EditableHtmlBlock: React.FC<EditableHtmlBlockProps> = ({
  id,
  className = '',
  initialHtml,
  editMode,
  as = 'div',
  onInput,
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!initializedRef.current && ref.current) {
      ref.current.innerHTML = initialHtml;
      initializedRef.current = true;
    }
  }, [initialHtml]);

  const commonProps = {
    id,
    className: `${className} editable`.trim(),
    contentEditable: editMode,
    suppressContentEditableWarning: true,
    spellCheck: editMode,
    onInput,
  };

  if (as === 'p') {
    return (
      <p
        ref={(el) => {
          ref.current = el;
        }}
        {...commonProps}
      />
    );
  }
  if (as === 'ul') {
    return (
      <ul
        ref={(el) => {
          ref.current = el;
        }}
        {...commonProps}
      />
    );
  }
  return (
    <div
      ref={(el) => {
        ref.current = el;
      }}
      {...commonProps}
    />
  );
};
