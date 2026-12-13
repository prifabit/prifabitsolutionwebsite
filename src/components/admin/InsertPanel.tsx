import { useEffect, useRef, useState } from 'react';
import { checkImageUrl } from '../../lib/blogAdmin';

export type InsertRequest = { kind: 'link'; href: string; text: string } | { kind: 'image'; src: string; alt: string; caption: string };

interface Props {
  kind: InsertRequest['kind'];
  /** Text selected in the editor when the panel opened. */
  selectedText: string;
  onInsert: (req: InsertRequest) => void;
  onCancel: () => void;
}

function linkProblem(href: string): string | null {
  const v = href.trim();
  if (!v) return 'Enter the link address.';
  if (/^mailto:[^@\s]+@[^@\s]+$/i.test(v)) return null;
  if (v.startsWith('/') && !v.startsWith('//')) return null;
  try {
    const u = new URL(v);
    return u.protocol === 'https:' || u.protocol === 'http:' ? null : 'Links must start with https://, http://, mailto: or / for a page on this site.';
  } catch {
    return 'Enter a full address such as https://example.com/page, or /contact for a page on this site.';
  }
}

/** Inline panel (not a browser prompt) for adding a link or an image to the article. */
export default function InsertPanel({ kind, selectedText, onInsert, onCancel }: Props) {
  const first = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState('');
  const [text, setText] = useState(selectedText);
  const [alt, setAlt] = useState('');
  const [caption, setCaption] = useState('');
  const [error, setError] = useState<string | null>(null);
  useEffect(() => first.current?.focus(), []);

  const submit = () => {
    if (kind === 'link') {
      const problem = linkProblem(url);
      if (problem) return setError(problem);
      return onInsert({ kind, href: url.trim(), text: text.trim() });
    }
    const check = checkImageUrl(url);
    if (check.kind === 'empty') return setError('Enter the image link.');
    if (check.kind === 'error') return setError(check.message);
    if (!alt.trim()) return setError('Describe the image for people who cannot see it (alt text).');
    onInsert({ kind, src: check.url, alt: alt.trim(), caption: caption.trim() });
  };

  const id = (n: string) => `insert-${kind}-${n}`;
  return (
    <div
      role="group"
      aria-label={kind === 'link' ? 'Add link' : 'Add image'}
      className="space-y-3 border-b border-line bg-white p-4"
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submit();
        }
        if (e.key === 'Escape') {
          e.stopPropagation();
          onCancel();
        }
      }}
    >
      <div>
        <label htmlFor={id('url')} className="field-label">{kind === 'link' ? 'Link address' : 'Image link'}</label>
        <input ref={first} id={id('url')} type="text" inputMode="url" className="field py-2" value={url} onChange={(e) => { setUrl(e.target.value); setError(null); }} placeholder={kind === 'link' ? 'https://… or /contact' : 'https://… .jpg or /images/…'} aria-describedby={error ? id('error') : undefined} aria-invalid={error ? true : undefined} />
      </div>
      {kind === 'link' && !selectedText && (
        <div>
          <label htmlFor={id('text')} className="field-label">Link text</label>
          <input id={id('text')} type="text" className="field py-2" value={text} onChange={(e) => setText(e.target.value)} placeholder="The words readers click" />
        </div>
      )}
      {kind === 'image' && (
        <>
          <div>
            <label htmlFor={id('alt')} className="field-label">Alt text (describe the image) *</label>
            <input id={id('alt')} type="text" className="field py-2" value={alt} onChange={(e) => { setAlt(e.target.value); setError(null); }} placeholder="e.g. Dashboard showing monthly sales by region" />
          </div>
          <div>
            <label htmlFor={id('caption')} className="field-label">Caption <span className="font-normal text-ink-500">(optional)</span></label>
            <input id={id('caption')} type="text" className="field py-2" value={caption} onChange={(e) => setCaption(e.target.value)} />
          </div>
        </>
      )}
      {error && <p id={id('error')} className="field-error" role="alert">{error}</p>}
      <div className="flex gap-3">
        <button type="button" className="btn-primary py-2" onClick={submit}>{kind === 'link' ? 'Add link' : 'Add image'}</button>
        <button type="button" className="btn-secondary py-2" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}
