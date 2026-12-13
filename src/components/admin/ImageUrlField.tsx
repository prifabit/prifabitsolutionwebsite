import { useState } from 'react';
import { checkImageUrl } from '../../lib/blogAdmin';

interface Props {
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

/**
 * Featured image link. Images are not uploaded: the link must point to an
 * image hosted elsewhere (or on this site). Shows a small preview so the
 * administrator can see the link works.
 */
export default function ImageUrlField({ value, error, onChange }: Props) {
  const check = checkImageUrl(value);
  const [broken, setBroken] = useState<string | null>(null);
  const previewUrl = check.kind === 'ok' || check.kind === 'warning' ? check.url : null;
  const shownError = error ?? (check.kind === 'error' ? check.message : undefined);
  const describedBy = ['image-hint', shownError ? 'image-error' : '', check.kind === 'warning' || broken === previewUrl ? 'image-warning' : ''].filter(Boolean).join(' ');

  return (
    <div>
      <label htmlFor="post-image" className="field-label">
        Featured image link <span className="font-normal text-ink-500">(optional)</span>
      </label>
      <input
        id="post-image"
        name="image"
        type="text"
        inputMode="url"
        className="field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={shownError ? true : undefined}
        aria-describedby={describedBy}
        placeholder="https://… /article-image.jpg"
      />
      <p id="image-hint" className="field-hint">
        Paste a link to an image made for this article: a full link starting with https:// that ends in .jpg, .png, .webp or .avif, or a path on this site such as /images/example.jpg. Images are not uploaded or stored by the website, so the link must stay online. Best size: at least 1200 × 630 pixels. Leave empty for no image.
      </p>
      {shownError && (
        <p id="image-error" className="field-error">
          {shownError}
        </p>
      )}
      {check.kind === 'warning' && (
        <p id="image-warning" className="mt-1.5 text-sm text-amber-800">
          {check.message}
        </p>
      )}
      {broken === previewUrl && previewUrl && (
        <p id="image-warning" className="mt-1.5 text-sm text-amber-800" role="status">
          The image could not be loaded from this link. Check the link before publishing.
        </p>
      )}
      {previewUrl && broken !== previewUrl && (
        <img
          key={previewUrl}
          src={previewUrl}
          alt="Featured image preview"
          className="mt-3 aspect-[2/1] w-full max-w-xs rounded border border-line object-cover"
          onError={() => setBroken(previewUrl)}
          onLoad={() => setBroken(null)}
        />
      )}
    </div>
  );
}
