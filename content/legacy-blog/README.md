# Legacy built-in blog articles (not published)

These 13 articles shipped with the original site as built-in fallback content. They are **not shown on the public site** because:

- they are dated 2023 to early 2024 and several are generic ("trends", "best practices for 2024");
- every article carries the same byline, which PriFab has not yet confirmed;
- some promote claims that need checking (for example AI bot features in products).

They are kept here, outside `src/`, so they are not bundled. Hot-linked stock image URLs were removed.

To publish one: have the owner review and approve the text and the author, update facts and dates, then create it in Admin → Blog (Supabase). Add an approved author name to `APPROVED_AUTHORS` in `src/lib/blog.ts` only with written approval.
