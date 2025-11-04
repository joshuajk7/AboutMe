```markdown
# Portfolio — Implementation notes & deployment

This repository contains the portfolio site. Quick setup:

1. Install dependencies (if using Next.js / Node):
   - npm install
2. Environment:
   - For GitHub API queries, create a serverless function and set GITHUB_TOKEN in env.
3. Deploy:
   - Vercel or Netlify recommended for previews and serverless functions.
4. Accessibility:
   - Run Lighthouse and axe-core locally. Ensure focus-visible outlines and reduced-motion support.
5. SEO:
   - Ensure meta tags, title templates, open graph images.
6. Resume:
   - Keep a one-page ATS-friendly PDF in the root (resume.pdf) and a JSON version (resume.json) used by the viewer.

Suggested improvements:
- Add serverless cache for GitHub feed (12-hour TTL).
- Add MDX for project posts and a simple blog.
- Add tests for critical UI components.

```