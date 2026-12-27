/**
 * Post-build prerendering script for GitHub Pages SEO.
 * 
 * For each route (/kit/looker, /kit/charmer, ..., /about),
 * this script creates a directory with an index.html that contains:
 * 1. Proper SEO meta tags (title, description, OG tags, canonical, hreflang)
 * 2. A noscript section with meaningful content for crawlers
 * 3. The same JS/CSS assets as the main index.html so the SPA boots up
 * 
 * This ensures Google can crawl each page with unique meta tags even before
 * JavaScript executes, while the SPA takes over for interactive users.
 */

import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist');
const SITE_URL = 'https://loveveryfans.com';

// All kit IDs
const KIT_IDS = [
  'looker', 'charmer', 'senser', 'inspector', 'explorer', 'thinker',
  'babbler', 'adventurer', 'realist', 'companion', 'helper', 'enthusiast',
  'researcher', 'freeSpirit', 'observer', 'storyteller', 'problemSolver',
  'analyst', 'connector', 'examiner', 'persister', 'planner'
];

// SEO data for each kit (extracted from seoData.ts)
const kitSeoData = {
  looker: { title: "The Looker Play Kit (0-12 Weeks) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Discover the best affordable alternatives to the Lovevery Looker Play Kit for newborns 0-12 weeks. Compare real Amazon prices, ratings, and find high-contrast toy dupes for your baby.", age: "0-12 weeks" },
  charmer: { title: "The Charmer Play Kit (3-4 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Find the best Lovevery Charmer Play Kit alternatives for 3-4 month old babies. Compare Amazon dupes with real prices, ratings, and parent reviews for social smile stage toys.", age: "3-4 months" },
  senser: { title: "The Senser Play Kit (5-6 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Explore affordable alternatives to the Lovevery Senser Play Kit for 5-6 month old babies. Sensory toys, teethers, and activity mats with real Amazon prices and ratings.", age: "5-6 months" },
  inspector: { title: "The Inspector Play Kit (7-8 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Best Lovevery Inspector Play Kit alternatives for 7-8 month old babies. Object permanence toys, stacking cups, and more with Amazon prices and parent reviews.", age: "7-8 months" },
  explorer: { title: "The Explorer Play Kit (9-10 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Discover affordable Lovevery Explorer Play Kit alternatives for 9-10 month old babies. Crawling toys, shape sorters, and more with real Amazon prices and ratings.", age: "9-10 months" },
  thinker: { title: "The Thinker Play Kit (11-12 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Best Lovevery Thinker Play Kit alternatives for 11-12 month old babies. Problem-solving toys, first puzzles, and more with Amazon prices and parent reviews.", age: "11-12 months" },
  babbler: { title: "The Babbler Play Kit (13-15 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Find affordable Lovevery Babbler Play Kit alternatives for 13-15 month old toddlers. Language development toys, stacking toys, and more with real Amazon prices.", age: "13-15 months" },
  adventurer: { title: "The Adventurer Play Kit (16-18 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Best Lovevery Adventurer Play Kit alternatives for 16-18 month old toddlers. Walking toys, pretend play, and more with Amazon prices and parent reviews.", age: "16-18 months" },
  realist: { title: "The Realist Play Kit (19-21 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Discover affordable Lovevery Realist Play Kit alternatives for 19-21 month old toddlers. Pretend play, puzzles, and more with real Amazon prices and ratings.", age: "19-21 months" },
  companion: { title: "The Companion Play Kit (22-24 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Best Lovevery Companion Play Kit alternatives for 22-24 month old toddlers. Social play toys, building blocks, and more with Amazon prices and reviews.", age: "22-24 months" },
  helper: { title: "The Helper Play Kit (25-27 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Find affordable Lovevery Helper Play Kit alternatives for 25-27 month old toddlers. Practical life toys, Montessori tools, and more with real Amazon prices.", age: "25-27 months" },
  enthusiast: { title: "The Enthusiast Play Kit (28-30 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Best Lovevery Enthusiast Play Kit alternatives for 28-30 month old toddlers. Creative play toys, art supplies, and more with Amazon prices and parent reviews.", age: "28-30 months" },
  researcher: { title: "The Researcher Play Kit (31-33 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Discover affordable Lovevery Researcher Play Kit alternatives for 31-33 month old toddlers. STEM toys, science kits, and more with real Amazon prices and ratings.", age: "31-33 months" },
  freeSpirit: { title: "The Free Spirit Play Kit (34-36 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Best Lovevery Free Spirit Play Kit alternatives for 34-36 month old toddlers. Imaginative play, art tools, and more with Amazon prices and parent reviews.", age: "34-36 months" },
  observer: { title: "The Observer Play Kit (37-39 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Find affordable Lovevery Observer Play Kit alternatives for 37-39 month old preschoolers. Observation toys, nature kits, and more with real Amazon prices.", age: "37-39 months" },
  storyteller: { title: "The Storyteller Play Kit (40-42 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Best Lovevery Storyteller Play Kit alternatives for 40-42 month old preschoolers. Storytelling toys, language games, and more with Amazon prices and reviews.", age: "40-42 months" },
  problemSolver: { title: "The Problem Solver Play Kit (43-45 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Discover affordable Lovevery Problem Solver Play Kit alternatives for 43-45 month old preschoolers. Logic puzzles, STEM toys, and more with real Amazon prices.", age: "43-45 months" },
  analyst: { title: "The Analyst Play Kit (46-48 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Best Lovevery Analyst Play Kit alternatives for 46-48 month old preschoolers. Math toys, pattern games, and more with Amazon prices and parent reviews.", age: "46-48 months" },
  connector: { title: "The Connector Play Kit (49-51 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Find affordable Lovevery Connector Play Kit alternatives for 49-51 month old preschoolers. Social games, building toys, and more with real Amazon prices.", age: "49-51 months" },
  examiner: { title: "The Examiner Play Kit (52-54 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Best Lovevery Examiner Play Kit alternatives for 52-54 month old preschoolers. Detail-oriented toys, science experiments, and more with Amazon prices.", age: "52-54 months" },
  persister: { title: "The Persister Play Kit (55-57 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Discover affordable Lovevery Persister Play Kit alternatives for 55-57 month old preschoolers. Persistence toys, literacy games, and more with real Amazon prices.", age: "55-57 months" },
  planner: { title: "The Planner Play Kit (58-60 Months) | Lovevery Alternatives & Dupes | Lovevery Fans", desc: "Best Lovevery Planner Play Kit alternatives for 58-60 month old preschoolers. Time management toys, planning tools, and more with Amazon prices and reviews.", age: "58-60 months" },
};

// Read the main index.html to extract JS/CSS asset references
const mainHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');

// Extract script and link tags from the <head>
const scriptTags = mainHtml.match(/<script[^>]*src="[^"]*"[^>]*><\/script>/g) || [];
const cssTags = mainHtml.match(/<link[^>]*rel="stylesheet"[^>]*>/g) || [];
const faviconTags = mainHtml.match(/<link[^>]*rel="(?:icon|apple-touch-icon)"[^>]*>/g) || [];
const fontTags = mainHtml.match(/<link[^>]*(?:preconnect|fonts\.googleapis)[^>]*>/g) || [];

// Extract the module script tag (the main entry point)
const moduleScript = mainHtml.match(/<script type="module"[^>]*>[\s\S]*?<\/script>/g) || [];

const assetTags = [...fontTags, ...faviconTags, ...cssTags].join('\n    ');
const scriptTagsStr = [...scriptTags, ...moduleScript].join('\n    ');

function generateKitHtml(kitId) {
  const seo = kitSeoData[kitId];
  const pageUrl = `${SITE_URL}/kit/${kitId}/`;
  const kitName = kitId.charAt(0).toUpperCase() + kitId.slice(1);
  
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5" />
    <title>${seo.title}</title>
    <meta name="description" content="${seo.desc}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${pageUrl}" />
    <link rel="alternate" hreflang="x-default" href="${pageUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${seo.title}" />
    <meta property="og:description" content="${seo.desc}" />
    <meta property="og:image" content="https://loveveryfans.com/hero.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Lovevery Fans" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${seo.title}" />
    <meta name="twitter:description" content="${seo.desc}" />
    <meta name="twitter:image" content="https://loveveryfans.com/hero.jpg" />
    <meta name="theme-color" content="#FAF7F2" />
    ${assetTags}
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "${SITE_URL}/"},
        {"@type": "ListItem", "position": 2, "name": "The ${kitName} Play Kit", "item": "${pageUrl}"}
      ]
    }
    </script>
    ${scriptTagsStr}
  </head>
  <body>
    <div id="root"></div>
    <noscript>
      <div style="max-width:800px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>The ${kitName} Play Kit (${seo.age})</h1>
        <p>${seo.desc}</p>
        <p><a href="/">← Back to Lovevery Fans Homepage</a></p>
        <p><a href="/about/">About Us</a></p>
      </div>
    </noscript>
  </body>
</html>`;
}

function generateAboutHtml() {
  const pageUrl = `${SITE_URL}/about/`;
  const title = "About Us | Lovevery Fans";
  const desc = "Learn about the story behind Lovevery Fans — an independent, ad-free community guide built by parents for parents. Not affiliated with Lovevery Inc.";
  
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5" />
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${pageUrl}" />
    <link rel="alternate" hreflang="x-default" href="${pageUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:image" content="https://loveveryfans.com/hero.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Lovevery Fans" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${desc}" />
    <meta name="twitter:image" content="https://loveveryfans.com/hero.jpg" />
    <meta name="theme-color" content="#FAF7F2" />
    ${assetTags}
    ${scriptTagsStr}
  </head>
  <body>
    <div id="root"></div>
    <noscript>
      <div style="max-width:800px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>About Lovevery Fans</h1>
        <p>${desc}</p>
        <p><a href="/">← Back to Lovevery Fans Homepage</a></p>
      </div>
    </noscript>
  </body>
</html>`;
}

// Blog post slugs and SEO data
const BLOG_SLUGS = [
  'lovevery-worth-it-2026',
  'baby-milestones-toy-guide',
  'save-money-lovevery-alternatives',
];

const blogSeoData = {
  'lovevery-worth-it-2026': {
    title: 'Is Lovevery Worth It in 2026? Honest Review | Lovevery Fans',
    desc: 'An honest, in-depth review of whether Lovevery Play Kits are worth the price in 2026. Compare costs, quality, and discover affordable Amazon alternatives.',
    date: '2026-01-15',
  },
  'baby-milestones-toy-guide': {
    title: 'Baby Milestones & Toy Guide (0-12 Months) | Lovevery Fans',
    desc: 'A comprehensive month-by-month guide to baby development milestones from 0-12 months, with recommended toys for each stage.',
    date: '2026-02-01',
  },
  'save-money-lovevery-alternatives': {
    title: 'How to Save Money with Lovevery Alternatives | Lovevery Fans',
    desc: 'Discover how to get the Lovevery experience for a fraction of the price. Our complete guide to finding high-quality Amazon alternatives for every Play Kit.',
    date: '2026-03-01',
  },
};

function generateBlogIndexHtml() {
  const pageUrl = `${SITE_URL}/blog/`;
  const title = 'Blog | Lovevery Fans';
  const desc = 'Parenting tips, Lovevery reviews, and toy guides from the Lovevery Fans community. Honest advice from real parents.';

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5" />
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${pageUrl}" />
    <link rel="alternate" hreflang="x-default" href="${pageUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:image" content="https://loveveryfans.com/hero.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Lovevery Fans" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${desc}" />
    <meta name="twitter:image" content="https://loveveryfans.com/hero.jpg" />
    <meta name="theme-color" content="#FAF7F2" />
    ${assetTags}
    ${scriptTagsStr}
  </head>
  <body>
    <div id="root"></div>
    <noscript>
      <div style="max-width:800px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>Lovevery Fans Blog</h1>
        <p>${desc}</p>
        <ul>
${BLOG_SLUGS.map(slug => `          <li><a href="/blog/${slug}/">${blogSeoData[slug].title}</a></li>`).join('\n')}
        </ul>
        <p><a href="/">← Back to Lovevery Fans Homepage</a></p>
      </div>
    </noscript>
  </body>
</html>`;
}

function generateBlogPostHtml(slug) {
  const seo = blogSeoData[slug];
  const pageUrl = `${SITE_URL}/blog/${slug}/`;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5" />
    <title>${seo.title}</title>
    <meta name="description" content="${seo.desc}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${pageUrl}" />
    <link rel="alternate" hreflang="x-default" href="${pageUrl}" />
    <meta property="og:type" content="article" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${seo.title}" />
    <meta property="og:description" content="${seo.desc}" />
    <meta property="og:image" content="https://loveveryfans.com/hero.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Lovevery Fans" />
    <meta property="og:locale" content="en_US" />
    <meta property="article:published_time" content="${seo.date}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${seo.title}" />
    <meta name="twitter:description" content="${seo.desc}" />
    <meta name="twitter:image" content="https://loveveryfans.com/hero.jpg" />
    <meta name="theme-color" content="#FAF7F2" />
    ${assetTags}
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "${SITE_URL}/"},
        {"@type": "ListItem", "position": 2, "name": "Blog", "item": "${SITE_URL}/blog/"},
        {"@type": "ListItem", "position": 3, "name": "${seo.title.split(' | ')[0]}", "item": "${pageUrl}"}
      ]
    }
    </script>
    ${scriptTagsStr}
  </head>
  <body>
    <div id="root"></div>
    <noscript>
      <div style="max-width:800px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>${seo.title.split(' | ')[0]}</h1>
        <p>${seo.desc}</p>
        <p><a href="/blog/">← Back to Blog</a></p>
        <p><a href="/">← Back to Lovevery Fans Homepage</a></p>
      </div>
    </noscript>
  </body>
</html>`;
}

// Standalone product IDs and SEO data
const PRODUCT_IDS = [
  'music-set', 'bath-set', 'block-set', 'play-gym',
  'montessori-playshelf', 'buddy-stroller', 'pull-pup',
  'play-tunnel', 'sensory-strands', 'newborn-gift-set', 'montessori-placemat',
  'friendship-book-set', 'emotion-book-set',
  'play-every-way-table', 'real-life-play-kitchen', 'play-gym-woodland',
  'sensory-strands-woodland', 'babys-first-book-set', 'feelings-routines-gift-set',
  'stem-music-gift-set', 'christmastime-recipes-set', 'reading-skill-set', 'math-skill-set',
];

const productSeoData = {
  'music-set': { title: 'The Music Set | Lovevery Alternatives & Dupes | Lovevery Fans', desc: 'Discover the best affordable alternatives to the Lovevery Music Set. Compare real Amazon prices, ratings, and find musical toy dupes for your baby.', subtitle: 'Music Set' },
  'bath-set': { title: 'The Bath Set | Lovevery Alternatives & Dupes | Lovevery Fans', desc: 'Find the best Lovevery Bath Set alternatives. Compare Amazon dupes with real prices, ratings, and parent reviews for bath time learning toys.', subtitle: 'Bath Set' },
  'block-set': { title: 'The Block Set | Lovevery Alternatives & Dupes | Lovevery Fans', desc: 'Explore affordable alternatives to the Lovevery Block Set. Solid wood blocks with real Amazon prices, ratings, and parent reviews.', subtitle: 'Block Set' },
  'play-gym': { title: 'The Play Gym | Lovevery Alternatives & Dupes | Lovevery Fans', desc: 'Best Lovevery Play Gym alternatives. Compare activity gym dupes with real Amazon prices, ratings, and parent reviews for newborn development.', subtitle: 'Play Gym' },
  'montessori-playshelf': { title: 'The Montessori Playshelf | Toy Storage & Organization | Lovevery Fans', desc: 'Explore the Lovevery Montessori Playshelf — a 2-in-1 Baltic birch storage shelf for easy toy rotation. Community tips, play ideas, and honest parent reviews.', subtitle: 'Montessori Playshelf' },
  'buddy-stroller': { title: 'The Buddy Stroller | Walk & Push Toy | Lovevery Fans', desc: 'Discover the Lovevery Buddy Stroller — a Montessori-inspired push toy for early walkers. Community play tips, activity ideas, and honest parent reviews.', subtitle: 'Buddy Stroller' },
  'pull-pup': { title: 'The Pull Pup | Pull-Along Walking Toy | Lovevery Fans', desc: 'Explore the Lovevery Pull Pup — a wooden pull-along dog with flip-up ears and tail. Community play tips, walking games, and honest parent reviews.', subtitle: 'Pull Pup' },
  'play-tunnel': { title: 'The Play Tunnel | Crawl & Explore | Lovevery Fans', desc: 'Discover the Lovevery Play Tunnel — an indoor/outdoor crawl tunnel for active toddlers. Community play tips, creative games, and honest parent reviews.', subtitle: 'Play Tunnel' },
  'sensory-strands': { title: 'Sensory Strands | Baby Teething & Exploration | Lovevery Fans', desc: 'Explore Lovevery Sensory Strands — a multi-textured teething and grasping toy for babies. Community tips, sensory play ideas, and honest parent reviews.', subtitle: 'Sensory Strands' },
  'newborn-gift-set': { title: 'Newborn Gift Set | Play Gym + Looker Kit Bundle | Lovevery Fans', desc: 'Discover the Lovevery Newborn Gift Set — bundling the Play Gym, Looker Kit, and Sensory Strands. Community tips, development activities, and parent reviews.', subtitle: 'Newborn Gift Set' },
  'montessori-placemat': { title: 'Kid\'s Montessori Placemat & Utensils | Mealtime Independence | Lovevery Fans', desc: 'Explore the Lovevery Montessori Placemat & Utensils — helping toddlers learn independent table setting. Community tips, mealtime ideas, and parent reviews.', subtitle: 'Montessori Placemat & Utensils' },
  'friendship-book-set': { title: 'The Friendship Book Set | Social-Emotional Books | Lovevery Fans', desc: 'Explore the Lovevery Friendship Book Set — 10 board books with real children building social-emotional skills: empathy, turn-taking, apologizing, and boundaries. Ages 36+ months.', subtitle: 'Friendship Book Set' },
  'emotion-book-set': { title: 'The Emotion Book Set | SEL Emotion Books | Lovevery Fans', desc: 'Explore the Lovevery Emotion Book Set — 12 casebound books with real photos teaching children to identify, name, and regulate emotions, from primary feelings to complex ones. Ages 24+ months.', subtitle: 'Emotion Book Set' },
  'play-every-way-table': { title: 'The Play Every Way Table ($315) | Lovevery Fans', desc: 'The Lovevery Play Every Way Table — a 5-mode activity table (sensory table, magnetic chalkboard, water painting, ball run, flat top) for ages 18+ months. Bundles, add-on prices, and full details.', subtitle: 'Play Every Way Table' },
  'real-life-play-kitchen': { title: 'The Real Life Play Kitchen ($325) | Lovevery Fans', desc: 'The Lovevery Real Life Play Kitchen — now $325 (was $300), plus the Our Place collaboration colorway at $350 and the $30 pretend play cook set. Ages 18+ months.', subtitle: 'Real Life Play Kitchen' },
  'play-gym-woodland': { title: 'The Play Gym, Woodland Edition ($150) | Lovevery Fans', desc: 'The Lovevery Play Gym in the new Woodland colorway — the first new Play Gym color since 2017, released December 2026 at $150 for ages 0-12 months.', subtitle: 'Play Gym, Woodland Edition' },
  'sensory-strands-woodland': { title: 'Sensory Strands, Woodland Edition ($30) | Lovevery Fans', desc: 'Lovevery Sensory Strands in the new Woodland colorway — $30, ages 0-12 months. Same teething and grasping play, new colors.', subtitle: 'Sensory Strands, Woodland Edition' },
  'babys-first-book-set': { title: "Baby's First Book Set ($40) | Lovevery Fans", desc: "The Lovevery Baby's First Book Set — board books for newborns, $40. Part of the Book Bundles line, released November 2026.", subtitle: "Baby's First Book Set" },
  'feelings-routines-gift-set': { title: 'Feelings & Routines Gift Set ($114) | Lovevery Fans', desc: 'The Lovevery Feelings & Routines Gift Set — $114, released November 2026. Gift-ready Lovevery set details and official pricing.', subtitle: 'Feelings & Routines Gift Set' },
  'stem-music-gift-set': { title: 'STEM & Music Gift Set ($214) | Lovevery Fans', desc: 'The Lovevery STEM & Music Gift Set — $214, released November 2026. Gift-ready Lovevery set details and official pricing.', subtitle: 'STEM & Music Gift Set' },
  'christmastime-recipes-set': { title: 'My Christmastime Recipes Set ($28) | Lovevery Fans', desc: 'The Lovevery My Christmastime Recipes Set — a $28 seasonal holiday release from November 2026.', subtitle: 'My Christmastime Recipes Set' },
  'reading-skill-set': { title: 'The Reading Skill Set ($160/part, $435 set) | Lovevery Fans', desc: 'The Lovevery Reading Skill Set — 3 parts at $160 each (up from $155), full set $435 for Pre-K to Grade 2. Part-by-part breakdown and pricing.', subtitle: 'Reading Skill Set' },
  'math-skill-set': { title: 'The Math Skill Set ($160/part, $435 set) | Lovevery Fans', desc: 'The Lovevery Math Skill Set — now 3 parts at $160 each, full set $435 for Pre-K to Grade 3. New Part 3 pre-orders ship March 2027.', subtitle: 'Math Skill Set' },
};

function generateProductHtml(productId) {
  const seo = productSeoData[productId];
  const pageUrl = `${SITE_URL}/product/${productId}/`;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5" />
    <title>${seo.title}</title>
    <meta name="description" content="${seo.desc}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${pageUrl}" />
    <link rel="alternate" hreflang="x-default" href="${pageUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${seo.title}" />
    <meta property="og:description" content="${seo.desc}" />
    <meta property="og:image" content="https://loveveryfans.com/hero.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Lovevery Fans" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${seo.title}" />
    <meta name="twitter:description" content="${seo.desc}" />
    <meta name="twitter:image" content="https://loveveryfans.com/hero.jpg" />
    <meta name="theme-color" content="#FAF7F2" />
    ${assetTags}
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "${SITE_URL}/"},
        {"@type": "ListItem", "position": 2, "name": "The ${seo.subtitle}", "item": "${pageUrl}"}
      ]
    }
    </script>
    ${scriptTagsStr}
  </head>
  <body>
    <div id="root"></div>
    <noscript>
      <div style="max-width:800px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>The ${seo.subtitle}</h1>
        <p>${seo.desc}</p>
        <p><a href="/">← Back to Lovevery Fans Homepage</a></p>
        <p><a href="/about/">About Us</a></p>
      </div>
    </noscript>
  </body>
</html>`;
}


// Mini Kit IDs and SEO data (The Mini Kits line — verified 2026-12-05, lovevery.com)
const MINI_KIT_IDS = [
  'floor-to-stroller', 'happy-diaper-changes', 'busy-baby', 'grab-and-go',
  'zoom-and-sort-carport', 'in-the-car', 'at-the-restaurant', 'on-the-airplane',
  'busy-toddler', 'how-do-you-feel', 'set-the-scene', 'lets-go',
  'explore-on-the-floor', 'crawl-to-me', 'little-cause-big-effect', 'walk-and-talk',
  'recipes-for-me', 'think-it-out', 'ready-for-routines', 'sort-and-match', 'feel-it-all',
];

const miniKitSeoData = {
  'floor-to-stroller': { name: 'Floor to Stroller Mini Kit', age: '0+ months' },
  'happy-diaper-changes': { name: 'Happy Diaper Changes Mini Kit', age: '0+ months' },
  'busy-baby': { name: 'Busy Baby Mini Kit', age: '3+ months' },
  'grab-and-go': { name: 'Grab & Go Mini Kit', age: '9+ months' },
  'zoom-and-sort-carport': { name: 'Zoom & Sort Carport Mini Kit', age: '12+ months' },
  'in-the-car': { name: 'In The Car Mini Kit', age: '18+ months' },
  'at-the-restaurant': { name: 'At The Restaurant Mini Kit', age: '18+ months' },
  'on-the-airplane': { name: 'On the Airplane Mini Kit', age: '18+ months' },
  'busy-toddler': { name: 'Busy Toddler Mini Kit', age: '18+ months' },
  'how-do-you-feel': { name: 'How Do You Feel? Mini Kit', age: '18+ months' },
  'set-the-scene': { name: 'Set the Scene Mini Kit', age: '24+ months' },
  'lets-go': { name: "Let's Go! Mini Kit", age: 'Ages 3+' },
  'explore-on-the-floor': { name: 'Explore on the Floor Mini Kit', age: '0+ months' },
  'crawl-to-me': { name: 'Crawl to Me Mini Kit', age: '6+ months' },
  'little-cause-big-effect': { name: 'Little Cause, Big Effect Mini Kit', age: '9+ months' },
  'walk-and-talk': { name: 'Walk & Talk Mini Kit', age: '12+ months' },
  'recipes-for-me': { name: 'Recipes for Me Mini Kit', age: '18+ months' },
  'think-it-out': { name: 'Think It Out Mini Kit', age: '18+ months' },
  'ready-for-routines': { name: 'Ready for Routines Mini Kit', age: '18+ months' },
  'sort-and-match': { name: 'Sort & Match Mini Kit', age: '18+ months' },
  'feel-it-all': { name: 'Feel It All Mini Kit', age: '24+ months' },
};

function miniKitSeo(id) {
  const d = miniKitSeoData[id];
  return {
    title: `${d.name} ($50) | Lovevery Mini Kit Contents & Guide | Lovevery Fans`,
    desc: `The Lovevery ${d.name} for ${d.age} — a $50 one-time Mini Kit (no subscription). Full official contents list, same-age Play Kit comparison, and crossover notes to avoid duplicate buys.`,
  };
}

function generateMiniKitHtml(id) {
  const seo = miniKitSeo(id);
  const d = miniKitSeoData[id];
  const pageUrl = `${SITE_URL}/mini-kit/${id}/`;
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5" />
    <title>${seo.title}</title>
    <meta name="description" content="${seo.desc}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${pageUrl}" />
    <link rel="alternate" hreflang="x-default" href="${pageUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${seo.title}" />
    <meta property="og:description" content="${seo.desc}" />
    <meta property="og:image" content="https://loveveryfans.com/hero.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Lovevery Fans" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${seo.title}" />
    <meta name="twitter:description" content="${seo.desc}" />
    <meta name="twitter:image" content="https://loveveryfans.com/hero.jpg" />
    <meta name="theme-color" content="#FAF7F2" />
    ${assetTags}
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "${SITE_URL}/"},
        {"@type": "ListItem", "position": 2, "name": "The Mini Kits", "item": "${SITE_URL}/mini-kit/"},
        {"@type": "ListItem", "position": 3, "name": "${d.name}", "item": "${pageUrl}"}
      ]
    }
    </script>
    ${scriptTagsStr}
  </head>
  <body>
    <div id="root"></div>
    <noscript>
      <div style="max-width:800px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>${d.name} (${d.age}) — $50</h1>
        <p>${seo.desc}</p>
        <p><a href="/mini-kit/">← All Mini Kits</a></p>
        <p><a href="/">← Back to Lovevery Fans Homepage</a></p>
      </div>
    </noscript>
  </body>
</html>`;
}

function generateMiniKitIndexHtml() {
  const pageUrl = `${SITE_URL}/mini-kit/`;
  const title = 'The Mini Kits — All 21 Lovevery Mini Kits ($50 Each) | Lovevery Fans';
  const desc = 'All 21 Lovevery Mini Kits at $50 each — one-time purchase, no subscription. Official contents lists, Mini Kit vs Play Kit comparison, and same-age recommendations.';
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5" />
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${pageUrl}" />
    <link rel="alternate" hreflang="x-default" href="${pageUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${pageUrl}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${desc}" />
    <meta property="og:image" content="https://loveveryfans.com/hero.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:site_name" content="Lovevery Fans" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${desc}" />
    <meta name="twitter:image" content="https://loveveryfans.com/hero.jpg" />
    <meta name="theme-color" content="#FAF7F2" />
    ${assetTags}
    ${scriptTagsStr}
  </head>
  <body>
    <div id="root"></div>
    <noscript>
      <div style="max-width:800px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1>The Mini Kits — 21 Lovevery Mini Kits at $50 Each</h1>
        <p>${desc}</p>
        <ul>
${MINI_KIT_IDS.map(id => `          <li><a href="/mini-kit/${id}/">${miniKitSeoData[id].name} (${miniKitSeoData[id].age})</a></li>`).join('\n')}
        </ul>
        <p><a href="/">← Back to Lovevery Fans Homepage</a></p>
      </div>
    </noscript>
  </body>
</html>`;
}

// Generate kit pages
let count = 0;
for (const kitId of KIT_IDS) {
  const dir = path.join(DIST_DIR, 'kit', kitId);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), generateKitHtml(kitId));
  count++;
  console.log(`  ✓ /kit/${kitId}/index.html`);
}

// Generate about page
const aboutDir = path.join(DIST_DIR, 'about');
fs.mkdirSync(aboutDir, { recursive: true });
fs.writeFileSync(path.join(aboutDir, 'index.html'), generateAboutHtml());
count++;
console.log(`  ✓ /about/index.html`);

// Generate compare page (client route /compare linked from Home)
function generateCompareHtml() {
  const pageUrl = `${SITE_URL}/compare/`;
  const title = "Compare Lovevery Play Kits | Lovevery Fans";
  const desc = "Side-by-side comparison of Lovevery Play Kits by age, price, and toys — find the right kit for your baby's stage.";
  return generateAboutHtml()
    .split(`${SITE_URL}/about/`).join(pageUrl)
    .split("About Us | Lovevery Fans").join(title)
    .split("About Lovevery Fans").join("Compare Lovevery Play Kits")
    .split("Learn about the story behind Lovevery Fans — an independent, ad-free community guide built by parents for parents. Not affiliated with Lovevery Inc.").join(desc);
}
const compareDir = path.join(DIST_DIR, 'compare');
fs.mkdirSync(compareDir, { recursive: true });
fs.writeFileSync(path.join(compareDir, 'index.html'), generateCompareHtml());
count++;
console.log(`  ✓ /compare/index.html`);

// Generate standalone product pages
for (const productId of PRODUCT_IDS) {
  const dir = path.join(DIST_DIR, 'product', productId);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), generateProductHtml(productId));
  count++;
  console.log(`  ✓ /product/${productId}/index.html`);
}

// Generate Mini Kit index + detail pages
const miniIndexDir = path.join(DIST_DIR, 'mini-kit');
fs.mkdirSync(miniIndexDir, { recursive: true });
fs.writeFileSync(path.join(miniIndexDir, 'index.html'), generateMiniKitIndexHtml());
count++;
console.log(`  ✓ /mini-kit/index.html`);
for (const miniId of MINI_KIT_IDS) {
  const dir = path.join(DIST_DIR, 'mini-kit', miniId);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), generateMiniKitHtml(miniId));
  count++;
  console.log(`  ✓ /mini-kit/${miniId}/index.html`);
}

// Generate blog index page
const blogDir = path.join(DIST_DIR, 'blog');
fs.mkdirSync(blogDir, { recursive: true });
fs.writeFileSync(path.join(blogDir, 'index.html'), generateBlogIndexHtml());
count++;
console.log(`  ✓ /blog/index.html`);

// Generate individual blog post pages
for (const slug of BLOG_SLUGS) {
  const dir = path.join(DIST_DIR, 'blog', slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), generateBlogPostHtml(slug));
  count++;
  console.log(`  ✓ /blog/${slug}/index.html`);
}

console.log(`\n✅ Prerendered ${count} pages successfully!`);

// ── Sitemap ────────────────────────────────────────────────────────────────
// Generate sitemap.xml from the exact routes prerendered above so it can
// never drift from reality (stale entries caused Search Console 404 /
// soft-404 reports). Only canonical, indexable URLs are listed.
const sitemapEntries = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about/', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/', priority: '0.7', changefreq: 'weekly' },
  ...BLOG_SLUGS.map((slug) => ({ path: `/blog/${slug}/`, priority: '0.7', changefreq: 'monthly' })),
  ...KIT_IDS.map((id) => ({ path: `/kit/${id}/`, priority: '0.9', changefreq: 'weekly' })),
  ...PRODUCT_IDS.map((id) => ({ path: `/product/${id}/`, priority: '0.8', changefreq: 'weekly' })),
  { path: '/mini-kit/', priority: '0.8', changefreq: 'weekly' },
  ...MINI_KIT_IDS.map((id) => ({ path: `/mini-kit/${id}/`, priority: '0.8', changefreq: 'weekly' })),
  { path: '/compare/', priority: '0.7', changefreq: 'monthly' },
];
const lastmod = new Date().toISOString().split('T')[0];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries.map((e) => `  <url>
    <loc>${SITE_URL}${e.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${e.path}"/>
  </url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml);
console.log(`✅ sitemap.xml generated with ${sitemapEntries.length} URLs (lastmod ${lastmod})`);
