import { useCallback, useEffect, useRef, useState } from 'react';
import { Bold, Heading2, Heading3, Image as ImageIcon, Italic, Link2, Link2Off, List, ListOrdered, Pilcrow, Quote, Redo2, Undo2, type LucideIcon } from 'lucide-react';
import InsertPanel, { type InsertRequest } from './InsertPanel';
import { cleanPastedHtml, sanitizeHtml } from '../../lib/sanitize';

interface Props {
  value: string;
  error?: string;
  onChange: (html: string) => void;
}

type Tool = { label: string; icon: LucideIcon; run: () => void; state?: string };

/*
 * Visual article editor with no extra dependency: a contentEditable area
 * styled exactly like the public article (.article-body), a formatting
 * toolbar using the browser's editing commands, sanitised paste, link and
 * image dialogs, and an "Edit HTML" mode for advanced users. The browser's
 * editing commands (document.execCommand) are deprecated as a standard but
 * still supported by every current browser; see the implementation report.
 */
export default function ArticleContentField({ value, error, onChange }: Props) {
  const editorRef = useRef<HTMLDivElement>(null);
  const savedRange = useRef<Range | null>(null);
  /** Markup as loaded, so focusing and leaving without edits is not a change. */
  const loaded = useRef('');
  const [mode, setMode] = useState<'visual' | 'html'>('visual');
  const [panel, setPanel] = useState<InsertRequest['kind'] | null>(null);
  const [active, setActive] = useState<Record<string, boolean>>({});

  // Load content into the editable area when it opens or after HTML mode.
  useEffect(() => {
    const el = editorRef.current;
    if (mode === 'visual' && el) {
      el.innerHTML = sanitizeHtml(value) || '<p><br></p>';
      loaded.current = el.innerHTML;
    }
    // Only when switching modes; typing must not reset the caret.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const emit = useCallback(() => {
    const el = editorRef.current;
    if (!el || el.innerHTML === loaded.current) return;
    loaded.current = '';
    const html = el.innerHTML === '<p><br></p>' ? '' : el.innerHTML;
    onChange(html);
  }, [onChange]);

  const refreshState = useCallback(() => {
    const el = editorRef.current;
    const sel = document.getSelection();
    if (!el || !sel || !sel.anchorNode || !el.contains(sel.anchorNode)) return;
    const block = String(document.queryCommandValue('formatBlock') || '').toLowerCase();
    // Headings are bold by style; only report Bold for real <b>/<strong> text.
    const heading = block === 'h2' || block === 'h3';
    setActive({ bold: !heading && document.queryCommandState('bold'), italic: document.queryCommandState('italic'), ul: document.queryCommandState('insertUnorderedList'), ol: document.queryCommandState('insertOrderedList'), h2: block === 'h2', h3: block === 'h3', quote: block === 'blockquote', p: block === 'p' });
  }, []);

  useEffect(() => {
    document.addEventListener('selectionchange', refreshState);
    return () => document.removeEventListener('selectionchange', refreshState);
  }, [refreshState]);

  const exec = (command: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand('defaultParagraphSeparator', false, 'p');
    document.execCommand(command, false, arg);
    emit();
    refreshState();
  };
  const block = (tag: string) => exec('formatBlock', active[tag === 'blockquote' ? 'quote' : tag] ? 'p' : tag);

  const openPanel = (kind: InsertRequest['kind']) => {
    const sel = document.getSelection();
    savedRange.current = sel && sel.rangeCount && editorRef.current?.contains(sel.anchorNode) ? sel.getRangeAt(0).cloneRange() : null;
    setPanel(kind);
  };

  const insert = (req: InsertRequest) => {
    setPanel(null);
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    const sel = document.getSelection();
    if (savedRange.current && sel) {
      sel.removeAllRanges();
      sel.addRange(savedRange.current);
    }
    if (req.kind === 'link') {
      if (sel && !sel.isCollapsed) exec('createLink', req.href);
      else exec('insertHTML', cleanPastedHtml(`<a href="${escapeAttr(req.href)}">${escapeText(req.text || req.href)}</a>`));
    } else {
      // A figure cannot sit inside a paragraph, so it is inserted after the
      // current block (or replaces it when the block is empty).
      const figure = document.createElement('figure');
      const img = document.createElement('img');
      img.src = req.src;
      img.alt = req.alt;
      figure.append(img);
      if (req.caption) {
        const cap = document.createElement('figcaption');
        cap.textContent = req.caption;
        figure.append(cap);
      }
      const after = document.createElement('p');
      after.append(document.createElement('br'));
      let blockEl: Node | null = savedRange.current?.startContainer ?? null;
      while (blockEl && blockEl.parentNode !== el) blockEl = blockEl.parentNode;
      if (blockEl instanceof HTMLElement && !blockEl.textContent?.trim() && !blockEl.querySelector('img')) blockEl.replaceWith(figure);
      else if (blockEl) blockEl.parentNode?.insertBefore(figure, blockEl.nextSibling);
      else el.append(figure);
      figure.after(after);
      const range = document.createRange();
      range.setStart(after, 0);
      sel?.removeAllRanges();
      sel?.addRange(range);
      emit();
    }
  };

  const onPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const html = e.clipboardData.getData('text/html');
    const text = e.clipboardData.getData('text/plain');
    const clean = html ? cleanPastedHtml(html) : text.split(/\n{2,}/).map((para) => `<p>${escapeText(para).replace(/\n/g, '<br>')}</p>`).join('');
    exec('insertHTML', clean);
  };

  const tools: (Tool | 'sep')[] = [
    { label: 'Paragraph', icon: Pilcrow, run: () => exec('formatBlock', 'p'), state: 'p' },
    { label: 'Heading', icon: Heading2, run: () => block('h2'), state: 'h2' },
    { label: 'Subheading', icon: Heading3, run: () => block('h3'), state: 'h3' },
    'sep',
    { label: 'Bold', icon: Bold, run: () => exec('bold'), state: 'bold' },
    { label: 'Italic', icon: Italic, run: () => exec('italic'), state: 'italic' },
    'sep',
    { label: 'Bulleted list', icon: List, run: () => exec('insertUnorderedList'), state: 'ul' },
    { label: 'Numbered list', icon: ListOrdered, run: () => exec('insertOrderedList'), state: 'ol' },
    { label: 'Quote', icon: Quote, run: () => block('blockquote'), state: 'quote' },
    'sep',
    { label: 'Add link', icon: Link2, run: () => openPanel('link') },
    { label: 'Remove link', icon: Link2Off, run: () => exec('unlink') },
    { label: 'Add image', icon: ImageIcon, run: () => openPanel('image') },
    'sep',
    { label: 'Undo', icon: Undo2, run: () => exec('undo') },
    { label: 'Redo', icon: Redo2, run: () => exec('redo') },
  ];

  const describedBy = ['post-content-hint', error ? 'post-content-error' : ''].filter(Boolean).join(' ');

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <span id="post-content-label" className="field-label">Article *</span>
        <button type="button" className="mb-1.5 text-sm font-medium text-brand-700 underline underline-offset-4" onClick={() => { setPanel(null); setMode(mode === 'visual' ? 'html' : 'visual'); }}>
          {mode === 'visual' ? 'Edit HTML' : 'Visual editor'}
        </button>
      </div>

      {mode === 'visual' ? (
        <div className={`rounded border ${error ? 'border-red-600' : 'border-ink-300'} bg-white focus-within:border-brand-600 focus-within:ring-2 focus-within:ring-brand-100`}>
          <div role="toolbar" aria-label="Formatting" aria-controls="post-content" className="flex flex-wrap items-center gap-0.5 border-b border-line bg-paper p-1.5">
            {tools.map((t, i) =>
              t === 'sep' ? (
                <span key={`s${i}`} aria-hidden="true" className="mx-1 h-6 w-px bg-line" />
              ) : (
                <button
                  key={t.label}
                  type="button"
                  title={t.label}
                  aria-label={t.label}
                  aria-pressed={t.state ? Boolean(active[t.state]) : undefined}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={t.run}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded text-ink-700 hover:bg-white hover:text-ink-900 ${t.state && active[t.state] ? 'bg-white text-ink-900 shadow-sm ring-1 ring-line' : ''}`}
                >
                  <t.icon aria-hidden="true" className="h-[18px] w-[18px]" />
                </button>
              ),
            )}
          </div>
          {panel && <InsertPanel kind={panel} selectedText={savedRange.current?.toString() ?? ''} onInsert={insert} onCancel={() => { setPanel(null); editorRef.current?.focus(); }} />}
          <div
            id="post-content"
            ref={editorRef}
            role="textbox"
            aria-multiline="true"
            aria-labelledby="post-content-label"
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            contentEditable
            suppressContentEditableWarning
            onInput={emit}
            onBlur={emit}
            onPaste={onPaste}
            onKeyUp={refreshState}
            onMouseUp={refreshState}
            className="article-body article-editor max-h-[60vh] min-h-[320px] overflow-y-auto px-4 py-4 sm:px-6"
          />
        </div>
      ) : (
        <textarea
          id="post-content-html"
          rows={16}
          className="field font-mono text-sm"
          value={value}
          aria-labelledby="post-content-label"
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      <p id="post-content-hint" className="field-hint">
        {mode === 'visual'
          ? 'Write as in a word processor. Use Heading and Subheading for sections, and the list, quote, link and image buttons. Text pasted from Word or Google Docs keeps its headings, lists and links but loses fonts and colours. Use Preview to see the article as visitors will.'
          : 'Advanced: edit the article’s HTML directly. Scripts, forms, embedded frames and inline styles are removed when the article is shown on the website.'}
      </p>
      {error && (
        <p id="post-content-error" className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

function escapeText(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeAttr(s: string) {
  return escapeText(s).replace(/"/g, '&quot;');
}
