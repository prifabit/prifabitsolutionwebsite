# Image credits

Every photograph on the site is a real photo from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license): free for commercial use, no permission or attribution required. None is AI-generated. The people shown are not PriFab staff, and the site never presents them as PriFab's team or offices.

Files live in `public/images/` as `<name>-<width>.avif` and `.webp` (hero 640 to 2200 px, features 640 to 1600 px, cards 480 and 800 px), cropped to 3:2. They were downloaded once from the Unsplash CDN and resized with Pillow; the site never hotlinks Unsplash. The registry is `src/data/images.ts`.

`hero-data` and `feature-data` carry bounding-box labels ("car", "truck", "person") drawn by PriFab to illustrate image annotation; both are captioned as illustrations where they appear.

Product screens (`public/products/`) are real PriFab screenshots with demo data (register D10, D11).

| File | Unsplash source | Used for |
|---|---|---|
| `card-ai` | [photo-1531297484001-80022131f5a1](https://images.unsplash.com/photo-1531297484001-80022131f5a1) | Service card: AI Engineering |
| `card-data` | [photo-1551288049-bebda4e38f71](https://images.unsplash.com/photo-1551288049-bebda4e38f71) | Service card: Data Services |
| `card-software` | [photo-1517694712202-14dd9538aa97](https://images.unsplash.com/photo-1517694712202-14dd9538aa97) | Service card: Software Engineering |
| `card-staff` | [photo-1552664730-d307ca884978](https://images.unsplash.com/photo-1552664730-d307ca884978) | Service card: Staff Augmentation |
| `cta` | [photo-1606857521015-7f9fcf423740](https://images.unsplash.com/photo-1606857521015-7f9fcf423740) | Homepage closing call to action (background) |
| `feature-ai` | [photo-1580894894513-541e068a3e2b](https://images.unsplash.com/photo-1580894894513-541e068a3e2b) | Homepage AI feature |
| `feature-data` | [photo-1449824913935-59a10b8d2000](https://images.unsplash.com/photo-1449824913935-59a10b8d2000) | Homepage Data Services feature. Bounding boxes drawn by PriFab |
| `feature-staff` | [photo-1522071820081-009f0129c71c](https://images.unsplash.com/photo-1522071820081-009f0129c71c) | Homepage Staff Augmentation feature |
| `hero-ai` | [photo-1573164713988-8665fc963095](https://images.unsplash.com/photo-1573164713988-8665fc963095) | Hero slide 1 (AI Engineering), AI Engineering page hero |
| `hero-data` | [photo-1506521781263-d8422e82f27a](https://images.unsplash.com/photo-1506521781263-d8422e82f27a) | Hero slide 4 (Data Services), Data Services page hero. Bounding boxes drawn by PriFab |
| `hero-software` | [photo-1563986768609-322da13575f3](https://images.unsplash.com/photo-1563986768609-322da13575f3) | Hero slide 3 (Software Engineering), Software Engineering page hero |
| `hero-staff` | [photo-1531482615713-2afd69097998](https://images.unsplash.com/photo-1531482615713-2afd69097998) | Hero slide 2 (Staff Augmentation), Staff Augmentation page hero |
| `ind-automotive` | [photo-1503376780353-7e6692767b70](https://images.unsplash.com/photo-1503376780353-7e6692767b70) | Industry tile / case study card: automotive |
| `ind-distribution` | [photo-1586528116311-ad8dd3c8310d](https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d) | Industry tile / case study card: distribution |
| `ind-ecommerce` | [photo-1556742049-0cfed4f6a45d](https://images.unsplash.com/photo-1556742049-0cfed4f6a45d) | Industry tile / case study card: ecommerce |
| `ind-finance` | [photo-1611974789855-9c2a0a7236a3](https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3) | Industry tile / case study card: finance |
| `ind-food` | [photo-1526367790999-0150786686a2](https://images.unsplash.com/photo-1526367790999-0150786686a2) | Industry tile / case study card: food |
| `ind-healthcare` | [photo-1576091160550-2173dba999ef](https://images.unsplash.com/photo-1576091160550-2173dba999ef) | Industry tile / case study card: healthcare |
| `ind-insurance` | [photo-1554224155-6726b3ff858f](https://images.unsplash.com/photo-1554224155-6726b3ff858f) | Industry tile / case study card: insurance |
| `ind-media` | [photo-1489599849927-2ee91cede3ba](https://images.unsplash.com/photo-1489599849927-2ee91cede3ba) | Industry tile / case study card: media |
| `ind-real-estate` | [photo-1512453979798-5ea266f8880c](https://images.unsplash.com/photo-1512453979798-5ea266f8880c) | Industry tile / case study card: real estate |
| `why` | [photo-1551434678-e076c223a692](https://images.unsplash.com/photo-1551434678-e076c223a692) | Homepage Why PriFab |

To replace a photo, add new files with the same name and widths, or add a new entry to `src/data/images.ts`.
