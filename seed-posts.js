const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
    'https://antjskkvsidjkcdcmzic.supabase.co',
    'sb_publishable_gYjdETxyfIj1Cq571iFfAw_f6Ug_1J_'
);

const posts = [
    {
        title: 'The Ultimate Guide to SEO in 2026',
        slug: 'ultimate-guide-seo-2026',
        excerpt: 'Learn the latest SEO strategies and techniques to rank your website higher on Google in 2026. From core web vitals to AI-powered content optimization.',
        content: `<h2>Why SEO Still Matters in 2026</h2><p>Search engine optimization remains one of the most important digital marketing strategies. With over 8.5 billion searches per day on Google alone, organic traffic continues to be a goldmine for businesses of all sizes.</p><h2>Core Web Vitals & Page Experience</h2><p>Google's page experience signals have become even more critical. Ensure your website loads in under 2.5 seconds, has no layout shifts, and responds to user interactions within 100ms.</p><h3>Key Metrics to Track</h3><ul><li>Largest Contentful Paint (LCP) — under 2.5s</li><li>First Input Delay (FID) — under 100ms</li><li>Cumulative Layout Shift (CLS) — under 0.1</li></ul><h2>AI-Powered Content Strategy</h2><p>AI tools have transformed how we create and optimize content. Use them to identify content gaps, optimize existing pages, and create comprehensive topic clusters that establish topical authority.</p><h2>Link Building in the Modern Era</h2><p>Quality backlinks still matter, but the approach has evolved. Focus on creating linkable assets — original research, interactive tools, and comprehensive guides that naturally attract links.</p><h2>Technical SEO Checklist</h2><ul><li>Submit XML sitemaps to Google Search Console</li><li>Use structured data (Schema.org) for rich snippets</li><li>Implement canonical tags to avoid duplicate content</li><li>Optimize images with WebP format and lazy loading</li><li>Ensure mobile-first indexing readiness</li></ul><p>By following these strategies consistently, you'll see significant improvements in your organic search visibility within 3-6 months.</p>`,
        status: 'published',
        meta_title: 'Ultimate SEO Guide 2026 - Rank Higher on Google',
        meta_description: 'Complete guide to SEO in 2026. Learn strategies for core web vitals, AI content optimization, link building, and technical SEO.',
    },
    {
        title: 'Building a Modern Website with Next.js',
        slug: 'building-modern-website-nextjs',
        excerpt: 'Discover why Next.js is the preferred framework for building fast, SEO-friendly websites. A comprehensive tutorial for beginners and intermediate developers.',
        content: `<h2>What is Next.js?</h2><p>Next.js is a React framework that gives you the best developer experience with all the features you need for production: server-side rendering, static site generation, API routes, and more.</p><h2>Why Choose Next.js?</h2><p>Unlike a vanilla React app, Next.js provides built-in solutions for the most common web development challenges:</p><ul><li><strong>Automatic code splitting</strong> — Only loads the JavaScript needed for each page</li><li><strong>Server-side rendering</strong> — Better SEO and faster initial page loads</li><li><strong>API routes</strong> — Build your backend within the same project</li><li><strong>Image optimization</strong> — Automatic WebP conversion and lazy loading</li></ul><h2>Getting Started</h2><p>Create a new Next.js project with a single command:</p><pre><code>npx create-next-app@latest my-website</code></pre><h2>File-Based Routing</h2><p>Next.js uses the file system as an API. Every file in the <code>app/</code> directory becomes a route automatically. No need to configure a router — just create files and folders.</p><h2>Deploying to Vercel</h2><p>Push your code to GitHub and connect it to Vercel. Your site will be deployed globally with automatic HTTPS, edge CDN, and preview deployments for every pull request.</p>`,
        status: 'published',
        meta_title: 'Build Modern Websites with Next.js - Complete Guide',
        meta_description: 'Learn how to build fast, SEO-friendly websites with Next.js. Server-side rendering, API routes, and deployment guide included.',
    },
    {
        title: '10 Web Design Trends That Will Dominate This Year',
        slug: 'web-design-trends-2026',
        excerpt: 'Stay ahead of the curve with these cutting-edge web design trends including glassmorphism, micro-animations, 3D elements, and dark mode design patterns.',
        content: `<h2>1. Minimalist Dark Mode</h2><p>Dark mode has evolved beyond simple color inversion. Modern dark themes use carefully chosen contrast ratios, subtle gradients, and depth through shadows to create sophisticated, easy-on-the-eyes interfaces.</p><h2>2. Micro-Animations</h2><p>Subtle animations on hover states, page transitions, and loading states add personality and guide user attention. The key is restraint — animations should enhance, not distract.</p><h2>3. Bento Grid Layouts</h2><p>Made popular by Apple, bento grids offer a visually interesting way to display content in asymmetric, card-based layouts that are both beautiful and functional.</p><h2>4. Variable Fonts</h2><p>A single variable font file can replace multiple font weights and widths, improving performance while giving designers more creative control over typography.</p><h2>5. AI-Generated Imagery</h2><p>Custom AI-generated illustrations and backgrounds are replacing generic stock photography, giving brands a unique visual identity at a fraction of the cost.</p><h2>6. Scroll-Driven Animations</h2><p>CSS scroll-driven animations allow elements to animate based on scroll position without any JavaScript, creating engaging storytelling experiences.</p><h2>7. Glass Morphism 2.0</h2><p>Frosted glass effects combined with strategic blur create depth and hierarchy in interfaces, especially effective in overlay menus and card designs.</p><h2>8. 3D Elements</h2><p>WebGL and Three.js make it possible to add interactive 3D elements that respond to mouse movement and scroll, creating immersive product showcases.</p><h2>9. Asymmetric Typography</h2><p>Breaking the grid with oversized headlines, mixed weights, and creative text placement creates editorial-style layouts that stand out.</p><h2>10. Sustainability-First Design</h2><p>Lighter pages mean less energy consumption. Designers are embracing performance as a design principle, optimizing images, reducing HTTP requests, and using system fonts.</p>`,
        status: 'published',
        meta_title: '10 Web Design Trends 2026 - Modern UI/UX Patterns',
        meta_description: 'Explore the top web design trends for 2026 including dark mode, micro-animations, bento grids, and scroll-driven animations.',
    },
    {
        title: 'How to Start a Successful Blog from Scratch',
        slug: 'start-successful-blog-from-scratch',
        excerpt: 'Everything you need to know about starting a blog that attracts readers, builds authority, and generates income. From choosing a niche to monetization strategies.',
        content: `<h2>Step 1: Choose Your Niche</h2><p>The most successful blogs focus on a specific topic. Rather than writing about everything, narrow your focus to a subject you're knowledgeable and passionate about. Consider market demand, competition, and monetization potential.</p><h2>Step 2: Set Up Your Platform</h2><p>Choose a reliable CMS (like this one!) that offers customization, SEO features, and scalability. Invest in good hosting and a professional domain name that reflects your brand.</p><h2>Step 3: Create a Content Strategy</h2><p>Plan your content calendar at least 3 months in advance. Research keywords your audience is searching for and create content that genuinely helps them solve problems.</p><h3>Content Types That Work</h3><ul><li>How-to guides and tutorials</li><li>Listicles and roundup posts</li><li>Case studies and success stories</li><li>Expert interviews and Q&As</li><li>Opinion pieces and industry analysis</li></ul><h2>Step 4: Promote Your Content</h2><p>Writing great content is only half the battle. Share your posts on social media, build an email list, engage in relevant communities, and collaborate with other creators in your space.</p><h2>Step 5: Monetize Strategically</h2><p>Popular monetization methods include display advertising, affiliate marketing, sponsored content, digital products, and online courses. Start with one or two methods and expand as your audience grows.</p>`,
        status: 'published',
        meta_title: 'How to Start a Blog in 2026 - Complete Beginner Guide',
        meta_description: 'Step-by-step guide to starting a successful blog. Learn niche selection, content strategy, promotion, and monetization techniques.',
    },
    {
        title: 'Understanding JavaScript Async/Await',
        slug: 'understanding-javascript-async-await',
        excerpt: 'Master asynchronous JavaScript with practical examples of promises, async/await, and error handling patterns that every developer should know.',
        content: `<h2>The Problem with Callbacks</h2><p>Before promises and async/await, JavaScript relied heavily on callbacks for asynchronous operations. This often led to "callback hell" — deeply nested code that was difficult to read and maintain.</p><h2>Promises: A Better Way</h2><p>Promises represent the eventual completion (or failure) of an asynchronous operation. They provide <code>.then()</code> and <code>.catch()</code> methods for handling results and errors in a cleaner way.</p><pre><code>fetch('/api/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));</code></pre><h2>Async/Await: The Modern Approach</h2><p>Async/await is syntactic sugar built on top of promises. It makes asynchronous code look and behave like synchronous code, dramatically improving readability.</p><pre><code>async function fetchData() {
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}</code></pre><h2>Parallel Execution with Promise.all</h2><p>When you need to run multiple async operations simultaneously, use <code>Promise.all()</code> to wait for all of them to complete:</p><pre><code>const [users, posts] = await Promise.all([
  fetch('/api/users').then(r => r.json()),
  fetch('/api/posts').then(r => r.json()),
]);</code></pre><h2>Error Handling Best Practices</h2><p>Always wrap your await calls in try/catch blocks. For more granular error handling, you can catch errors on individual promises before they reach the main try/catch.</p>`,
        status: 'published',
        meta_title: 'JavaScript Async/Await Guide - Promises & Error Handling',
        meta_description: 'Learn JavaScript async/await with practical examples. Covers promises, parallel execution, and error handling patterns.',
    },
    {
        title: 'The Complete Guide to Content Marketing',
        slug: 'complete-guide-content-marketing',
        excerpt: 'Learn how to create a content marketing strategy that drives traffic, builds trust, and converts visitors into loyal customers.',
        content: `<h2>What is Content Marketing?</h2><p>Content marketing is the practice of creating and distributing valuable, relevant content to attract and retain a clearly defined audience. Unlike traditional advertising, it focuses on providing genuine value rather than directly promoting products.</p><h2>Why Content Marketing Works</h2><p>Consumers are increasingly skeptical of ads. Content marketing builds trust by positioning your brand as a helpful resource. Companies that blog consistently generate 67% more leads than those that don't.</p><h2>Creating Your Strategy</h2><h3>1. Define Your Audience</h3><p>Create detailed buyer personas that include demographics, pain points, goals, and preferred content formats. The more specific you are, the more effective your content will be.</p><h3>2. Audit Existing Content</h3><p>Before creating new content, review what you already have. Identify top-performing pieces, content gaps, and opportunities to update or repurpose existing material.</p><h3>3. Choose Your Channels</h3><p>Focus on 2-3 channels where your audience is most active. Quality presence on fewer channels beats mediocre presence on many.</p><h2>Measuring Success</h2><p>Track metrics that matter: organic traffic growth, time on page, email subscribers, and conversion rates. Vanity metrics like social shares matter less than actual business impact.</p>`,
        status: 'published',
        meta_title: 'Content Marketing Guide - Strategy, Tips & Best Practices',
        meta_description: 'Complete guide to content marketing strategy. Learn audience targeting, content creation, distribution channels, and ROI measurement.',
    },
    {
        title: 'Responsive Design: Mobile-First Approach',
        slug: 'responsive-design-mobile-first',
        excerpt: 'Why mobile-first design is essential in 2026 and how to implement responsive layouts using modern CSS techniques like Grid, Flexbox, and Container Queries.',
        content: `<h2>Mobile Traffic Dominates</h2><p>Over 60% of web traffic comes from mobile devices. Google uses mobile-first indexing, meaning it primarily uses the mobile version of your site for ranking. Designing for mobile first isn't optional — it's essential.</p><h2>The Mobile-First Mindset</h2><p>Start with the smallest screen size and progressively enhance for larger screens. This forces you to prioritize content and features, resulting in cleaner, more focused designs.</p><h2>Modern CSS for Responsive Design</h2><h3>CSS Grid</h3><p>Grid is perfect for two-dimensional layouts. Use <code>auto-fill</code> and <code>minmax()</code> to create responsive grids without media queries:</p><pre><code>.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}</code></pre><h3>Flexbox</h3><p>Flexbox excels at one-dimensional layouts and distributing space. Use <code>flex-wrap</code> for automatic wrapping on smaller screens.</p><h3>Container Queries</h3><p>Container queries let elements respond to their parent container's size rather than the viewport, enabling truly modular responsive components.</p><h2>Testing Your Responsive Design</h2><p>Test on real devices whenever possible. Use browser dev tools for quick checks, but nothing replaces actual device testing for touch interactions and performance.</p>`,
        status: 'published',
        meta_title: 'Mobile-First Responsive Design Guide - CSS Grid & Flexbox',
        meta_description: 'Learn mobile-first responsive design using CSS Grid, Flexbox, and Container Queries. Practical examples and testing tips included.',
    },
    {
        title: 'Email Marketing: Building Your First Newsletter',
        slug: 'email-marketing-building-newsletter',
        excerpt: 'A practical guide to building an email list, crafting compelling newsletters, and automating your email marketing for maximum engagement.',
        content: `<h2>Why Email Marketing Still Wins</h2><p>Despite the rise of social media, email marketing consistently delivers the highest ROI of any marketing channel — averaging $42 for every $1 spent. You own your email list, unlike social media followers.</p><h2>Building Your List</h2><p>Start with these proven lead magnet strategies:</p><ul><li><strong>Free guides and ebooks</strong> — Solve a specific problem your audience faces</li><li><strong>Email courses</strong> — Deliver value over 5-7 days</li><li><strong>Templates and checklists</strong> — Practical tools people can use immediately</li><li><strong>Exclusive content</strong> — Behind-the-scenes or early access</li></ul><h2>Crafting Your Newsletter</h2><p>The best newsletters follow a consistent format that subscribers come to expect and look forward to. Include a mix of original insights, curated links, and actionable tips.</p><h3>Subject Line Tips</h3><ul><li>Keep it under 50 characters</li><li>Use numbers and specific outcomes</li><li>Create curiosity without being clickbaity</li><li>Personalize when possible</li></ul><h2>Automation Essentials</h2><p>Set up these automated sequences: welcome series (5 emails), re-engagement campaign, and post-purchase follow-up. Automation ensures consistent communication without manual effort.</p>`,
        status: 'published',
        meta_title: 'Email Marketing Guide - Build & Grow Your Newsletter',
        meta_description: 'Learn to build an email list, write engaging newsletters, and automate email marketing. Proven strategies for higher open rates and ROI.',
    },
    {
        title: 'Database Design Best Practices',
        slug: 'database-design-best-practices',
        excerpt: 'Learn the fundamentals of database design including normalization, indexing, relationships, and query optimization for web applications.',
        content: `<h2>Good Design Saves Time</h2><p>A well-designed database is the foundation of every reliable web application. Poor database design leads to slow queries, data inconsistencies, and scaling nightmares that are painful to fix later.</p><h2>Normalization Basics</h2><p>Normalization reduces data redundancy and ensures data integrity through a series of "normal forms":</p><ul><li><strong>1NF:</strong> Each column contains atomic (single) values</li><li><strong>2NF:</strong> All non-key columns depend on the entire primary key</li><li><strong>3NF:</strong> No transitive dependencies between non-key columns</li></ul><h2>Choosing the Right Relationships</h2><p>Understand when to use one-to-one, one-to-many, and many-to-many relationships. Use junction tables for many-to-many relationships and foreign keys to enforce referential integrity.</p><h2>Indexing Strategy</h2><p>Indexes dramatically speed up read queries but slow down writes. Index columns that appear in WHERE clauses, JOIN conditions, and ORDER BY statements. Monitor query performance to identify missing indexes.</p><h2>Query Optimization Tips</h2><ul><li>Select only the columns you need — avoid SELECT *</li><li>Use EXPLAIN to understand query execution plans</li><li>Paginate large result sets with LIMIT and OFFSET</li><li>Use connection pooling for web applications</li><li>Consider read replicas for high-traffic applications</li></ul>`,
        status: 'published',
        meta_title: 'Database Design Best Practices for Web Applications',
        meta_description: 'Learn database design fundamentals: normalization, indexing, relationships, and query optimization. Essential guide for web developers.',
    },
    {
        title: 'Cybersecurity Essentials for Small Businesses',
        slug: 'cybersecurity-essentials-small-businesses',
        excerpt: 'Protect your business from cyber threats with these essential security practices covering passwords, backups, phishing prevention, and data protection.',
        content: `<h2>Small Businesses Are Prime Targets</h2><p>43% of cyberattacks target small businesses, and 60% of small businesses that suffer a cyberattack go out of business within six months. The good news: most attacks are preventable with basic security practices.</p><h2>Password Security</h2><p>Implement these password policies immediately:</p><ul><li>Use a password manager for all business accounts</li><li>Enable two-factor authentication everywhere possible</li><li>Require minimum 12-character passwords</li><li>Never reuse passwords across services</li></ul><h2>Backup Strategy: The 3-2-1 Rule</h2><p>Keep 3 copies of your data, on 2 different types of media, with 1 copy stored offsite. Test your backups regularly — a backup you can't restore is worthless.</p><h2>Phishing Prevention</h2><p>Train your team to recognize phishing attempts. Look for suspicious sender addresses, urgent language, unexpected attachments, and requests for sensitive information. When in doubt, verify through a different communication channel.</p><h2>Keeping Software Updated</h2><p>Enable automatic updates on all devices and software. Many cyberattacks exploit known vulnerabilities that have already been patched — you just need to install the updates.</p><h2>Incident Response Plan</h2><p>Have a plan before you need one. Know who to contact, how to isolate affected systems, and how to communicate with customers if a breach occurs. Practice the plan at least annually.</p>`,
        status: 'published',
        meta_title: 'Cybersecurity Guide for Small Businesses - Essential Tips',
        meta_description: 'Protect your small business from cyberattacks. Learn password security, backup strategies, phishing prevention, and incident response.',
    },
    {
        title: 'Getting Started with Supabase: The Open Source Firebase Alternative',
        slug: 'getting-started-supabase',
        excerpt: 'Supabase provides a complete backend with PostgreSQL database, authentication, storage, and real-time subscriptions. Learn how to get started.',
        content: `<h2>What is Supabase?</h2><p>Supabase is an open-source alternative to Firebase that gives you a PostgreSQL database, authentication, instant APIs, real-time subscriptions, and storage — all from a single dashboard.</p><h2>Why Developers Love Supabase</h2><ul><li><strong>PostgreSQL Power:</strong> Full relational database with joins, views, and functions</li><li><strong>Auto-generated APIs:</strong> RESTful and GraphQL endpoints created automatically</li><li><strong>Built-in Auth:</strong> Social logins, magic links, and row-level security</li><li><strong>Real-time:</strong> Subscribe to database changes via WebSockets</li><li><strong>Storage:</strong> S3-compatible file storage with CDN</li></ul><h2>Setting Up Your First Project</h2><p>Sign up at supabase.com, create a new project, and save your API URL and anon key. Install the client library in your project and you're ready to start querying data.</p><h2>Row Level Security (RLS)</h2><p>RLS is Supabase's killer feature. Define security policies directly on your database tables to control who can read, write, and update data. This moves authorization logic to the database layer, making it impossible to bypass.</p><h2>When to Use Supabase</h2><p>Supabase is ideal for MVPs, SaaS applications, content management systems, and any project that needs a solid backend without the overhead of building and maintaining your own API server.</p>`,
        status: 'published',
        meta_title: 'Supabase Tutorial - Open Source Firebase Alternative',
        meta_description: 'Get started with Supabase: PostgreSQL database, authentication, storage, and real-time APIs. Complete beginner tutorial.',
    },
    {
        title: 'Freelancing Tips: How to Land Your First Clients',
        slug: 'freelancing-tips-land-first-clients',
        excerpt: 'Practical advice for new freelancers on building a portfolio, setting rates, finding clients, and managing projects professionally.',
        content: `<h2>The Freelancing Landscape</h2><p>The freelance economy is booming. Over 70 million Americans freelanced in 2025, and the trend is accelerating globally. Whether you're a developer, designer, writer, or marketer — there's never been a better time to go independent.</p><h2>Building Your Portfolio</h2><p>You don't need paying clients to build a portfolio. Create personal projects, contribute to open source, redesign existing websites, or do pro-bono work for nonprofits. Show what you can do, not just what you've been paid to do.</p><h2>Setting Your Rates</h2><p>Research market rates for your skill level and location. Start with competitive rates, then increase as you build reputation and demand. Consider value-based pricing over hourly rates — clients care about outcomes, not hours.</p><h2>Finding Clients</h2><ul><li><strong>Network actively</strong> — Tell everyone you know what you do</li><li><strong>Cold outreach</strong> — Personalized emails to businesses you can help</li><li><strong>Content marketing</strong> — Blog about your expertise to attract inbound leads</li><li><strong>Freelance platforms</strong> — Upwork, Fiverr, and Toptal for initial clients</li><li><strong>Social proof</strong> — Collect testimonials and case studies from every project</li></ul><h2>Managing Projects</h2><p>Use contracts for every project, maintain clear communication, set realistic deadlines, and deliver on your promises. A satisfied client is your best marketing channel — they'll refer you to others.</p>`,
        status: 'published',
        meta_title: 'Freelancing Guide - How to Get Your First Clients',
        meta_description: 'Start freelancing successfully with tips on portfolio building, rate setting, client acquisition, and project management.',
    },
];

async function seed() {
    console.log('Fetching categories...');
    const { data: categories } = await supabase.from('categories').select('id, name');
    const categoryId = categories?.[0]?.id || null;
    console.log(`Found ${categories?.length || 0} categories. Using: ${categories?.[0]?.name || 'none'}`);

    console.log('Fetching existing user...');
    // Get any existing author from posts
    const { data: existingPosts } = await supabase.from('posts').select('author_id').limit(1);
    const authorId = existingPosts?.[0]?.author_id || null;
    console.log(`Author ID: ${authorId || 'none found'}`);

    if (!authorId) {
        console.error('No author found. Please create at least one post from the admin panel first.');
        process.exit(1);
    }

    console.log(`\nSeeding ${posts.length} blog posts...\n`);

    for (let i = 0; i < posts.length; i++) {
        const post = posts[i];
        const publishedAt = new Date();
        publishedAt.setDate(publishedAt.getDate() - (posts.length - i)); // stagger dates

        const { error } = await supabase.from('posts').insert({
            ...post,
            author_id: authorId,
            category_id: categoryId,
            published_at: publishedAt.toISOString(),
        });

        if (error) {
            console.log(`✗ Failed: ${post.title} — ${error.message}`);
        } else {
            console.log(`✓ Created: ${post.title}`);
        }
    }

    console.log('\n✅ Done! Refresh your blog page.');
}

seed();
