# Pranil Shrestha — Portfolio

React + Vite portfolio for https://www.shresthapranil.com.np/.

## Development

- `npm install` installs dependencies.
- `npm run dev` starts the development server.
- `npm run lint` checks JavaScript and React code.
- `npm run build` builds assets and prerenders both `dist/index.html` and `dist/react-native/index.html`.
- `npm run preview` previews the production output.

Deploy the entire `dist/` directory. The build renders the same React components into HTML so the portfolio content is available before JavaScript runs. The client then mounts the interactive page, including the one-time fade animations.

## Search and sharing

`index.html` contains the title, description, canonical URL, Open Graph/Twitter metadata, and Person/ProfilePage structured data. `public/robots.txt` permits crawling and points to `public/sitemap.xml`. The sitemap lists the homepage and the React Native project page. Keep the canonical and sharing metadata in `react-native/index.html` aligned with the deployed URL.

If the public domain changes, update the absolute URLs in both HTML templates, robots.txt and the sitemap. Keep structured data consistent with the visible portfolio content. Social previews use the existing profile photograph.

After deployment, submit https://www.shresthapranil.com.np/sitemap.xml to Google Search Console and inspect both the homepage and /react-native/ URLs. Check that each returns HTTP 200 directly and that the selected canonical matches the sitemap. Compare impressions and clicks for name, location and React Native searches over the next 28 days against the previous 28 days. Search engines control indexing and result appearance.
