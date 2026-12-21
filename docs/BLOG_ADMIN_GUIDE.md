# Blog administration guide

How PriFab administrators write and publish Insights articles. Applies once Supabase is configured for the site (until then, `/admin` shows "Website administration is not available yet").

## Publication status

Every article is either a **Draft** (not visible on the website) or **Published** (listed on `/blog` and readable at `/blog/<slug>`). The status is the `published` column of `blog_posts`. Saving never publishes: only the **Publish** button (after a confirmation) or the list's **Publish** action does.

## Workflow

1. **Sign in.** Go to `/admin`, sign in with your administrator email and password, then open the **Blog** tab.
2. **Create.** Click **New article**. Fill in Title, URL slug (filled in from the title; you can change it), Category, Featured image link (optional), Summary and Article.
3. **Write.** Use the toolbar: Paragraph, Heading, Subheading, Bold, Italic, Bulleted list, Numbered list, Quote, Add link, Remove link, Add image, Undo, Redo. Pasting from Word or Google Docs keeps headings, lists and links and removes fonts and colours. **Edit HTML** switches to the HTML source for advanced changes.
4. **Save draft.** Click **Save draft**. The message confirms the draft is not visible on the website.
5. **Preview.** Click **Preview** in the editor (shows unsaved changes) or in the article list. The preview uses the public article layout and is visible only to you.
6. **Publish.** Click **Publish**, then **Publish now**. The message gives the article's live address.
7. **Edit.** Click **Edit** on any article. Drafts keep **Save draft** and **Publish**; published articles have **Save changes**, which keeps them published and updates the live page.
8. **Unpublish.** Click **Unpublish** in the list and confirm. The article becomes a draft and its address shows "Article not found".
9. **Delete.** Click **Delete** and confirm **Delete permanently**. This cannot be undone; use Unpublish to hide an article but keep it.

## Rules the editor enforces

- **URL slug:** lowercase letters, numbers and single hyphens. A new article's slug follows the title until you edit it. An existing article's slug never changes when you edit its title. Changing the slug of a published article shows a warning and needs a tick to confirm, because the old address stops working (there are no automatic redirects for articles).
- **Duplicate slugs** are refused with a message; nothing is saved.
- **Featured image:** an `https://` link to an image file, or a site path such as `/images/example.jpg`. Images are not uploaded. Pexels and Unsplash links are refused because the public site hides generic stock photos.
- **Byline:** articles are published as "PriFab IT Solutions". A person's name is shown only if the owner has approved it in writing and a developer has added it to `APPROVED_AUTHORS` in `src/lib/blog.ts`. New articles store the company as author.
- **Errors:** if a save fails, nothing is reported as saved, your text stays in the editor, and the message says why (connection, sign-in expired, no permission, duplicate slug, invalid field). Connection and sign-in problems offer **Try again**.

## Search engines and sharing

- Each article gets its own title, description (from the Summary), canonical URL, Open Graph and Twitter tags, `article:published_time`/`modified_time` and `BlogPosting` structured data.
- `scripts/generate-sitemap.mjs` adds published articles to `sitemap.xml` at build time, using the public anon key (Row Level Security returns published rows only). An article published after the last build appears in the sitemap after the next build.
- Pages on `beta.*` hosts are marked `noindex, nofollow` in the page and, through `public/.htaccess`, with an `X-Robots-Tag` header.

## Tests

- `npm run test:blog`: unit tests for slugs, validation, image links, error messages and the sitemap generator.
- `npm run qa:blog`: browser checks with a mocked Supabase (see the header of `scripts/blog-qa.mjs` for the two builds it needs).
