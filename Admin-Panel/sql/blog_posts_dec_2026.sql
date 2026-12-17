-- Five blog articles for the website.
-- Safe to run more than once: a post whose slug already exists is skipped, never overwritten.
-- Live site: phpMyAdmin -> your database -> Import -> this file, and upload the covers
-- from Backend-PHP/uploads/blogs to the uploads/blogs folder.

SET NAMES utf8mb4;

INSERT IGNORE INTO blog_posts
  (title, slug, description, excerpt, content, image, categories, tags, author_name,
   publication_date, read_time, status, seo_title, meta_description)
VALUES
(
  'Why Your Business Needs a Website, Even If You Already Use Social Media',
  'why-your-business-needs-a-website',
  'Social media helps people discover you, but a website is the place you own. Here is what a business website does for you and what to put on it first.',
  'Social media helps people discover you, but a website is the place you own. Here is what a business website does for you and what to put on it first.',
  '<p>Many small businesses run entirely on Instagram, WhatsApp and word of mouth. It works, up to a point. Then a customer searches for you on Google, finds nothing, and calls the competitor who does show up.</p>
<p>Social media and a website do different jobs. Social media gets you noticed. A website gives people the information they need to decide, at any hour, without waiting for a reply.</p>
<h2>You own your website</h2>
<p>On a social platform you are a guest. The platform decides who sees your posts, and an account can be restricted without warning. Your domain and your website belong to you. Nobody can change the rules on you overnight.</p>
<h2>It answers questions before they are asked</h2>
<p>Most customers want to know the same few things: what you offer, roughly what it costs, where you are and whether they can trust you. A clear website answers all of that, so the people who contact you are already interested.</p>
<h2>It helps people find you on Google</h2>
<p>When someone searches for a service in their city, Google shows web pages and business profiles. Without a website you have far fewer chances to appear, however good your work is.</p>
<h2>What to include first</h2>
<p>You do not need twenty pages to start. These five things cover most small businesses:</p>
<ul>
<li><strong>A clear headline</strong> that says what you do and who it is for.</li>
<li><strong>Your services or products</strong>, each with a short, plain description.</li>
<li><strong>Proof</strong>, such as real reviews, photos of your work or client names you have permission to use.</li>
<li><strong>Contact details</strong> on every page, including a phone number people can tap.</li>
<li><strong>One main action</strong>, such as “Call now” or “Get a quote”.</li>
</ul>
<h2>Common mistakes to avoid</h2>
<ul>
<li>Building the site for a desktop and forgetting phones, where most visitors will see it.</li>
<li>Using stock phrases like “quality solutions” instead of saying what you really do.</li>
<li>Launching the site and never updating it again.</li>
</ul>
<h2>Start small, then grow</h2>
<p>A simple, fast and honest website is better than a large one that never gets finished. Launch the essentials, watch what visitors ask about, and add pages as you learn.</p>
<p>If you would like help planning yours, see our <a href="/services/web-development">web development services</a> or <a href="/contact">talk to our team</a>.</p>',
  '/uploads/blogs/business-website.png',
  '["Business"]', '["business website", "small business", "web design"]', 'Rodez Web Technologies',
  '2026-12-13 10:00:00', '3 min read', 'published',
  'Why Your Business Needs a Website | Rodez Web Technologies',
  'Social media gets you noticed, but a website is the place you own. Learn what a business website does for you and the five things to include first.'
),
(
  'WordPress vs Custom Development: Which Is Right for Your Website?',
  'wordpress-vs-custom-development',
  'WordPress is quick to launch and easy to edit. Custom development gives you full control. Compare cost, speed, security and upkeep before you choose.',
  'WordPress is quick to launch and easy to edit. Custom development gives you full control. Compare cost, speed, security and upkeep before you choose.',
  '<p>“Should we use WordPress or build it from scratch?” is one of the first questions in almost every website project. Neither is better in general. The right choice depends on what your website has to do.</p>
<h2>The short answer</h2>
<p>Choose <strong>WordPress</strong> if your site is mainly pages, blog posts or a standard online store, and you want to edit it yourself. Choose <strong>custom development</strong> if the website is the product: a booking system, a customer portal, or anything with rules that no plugin covers well.</p>
<h2>Side by side</h2>
<table>
<thead><tr><th>What matters</th><th>WordPress</th><th>Custom development</th></tr></thead>
<tbody>
<tr><td>Time to launch</td><td>Shorter, much is ready-made</td><td>Longer, built for you</td></tr>
<tr><td>Starting cost</td><td>Usually lower</td><td>Usually higher</td></tr>
<tr><td>Editing content</td><td>Built in</td><td>Needs an admin panel to be built</td></tr>
<tr><td>Unusual features</td><td>Depends on plugins</td><td>Anything you can specify</td></tr>
<tr><td>Upkeep</td><td>Regular core, theme and plugin updates</td><td>Needs a developer, fewer outside parts</td></tr>
</tbody>
</table>
<h2>When WordPress is the better fit</h2>
<ul>
<li>You publish articles or change pages often.</li>
<li>Your team is not technical and wants a familiar editor.</li>
<li>You need a standard store, and WooCommerce covers it.</li>
<li>You want to launch soon and improve over time.</li>
</ul>
<h2>When custom development is the better fit</h2>
<ul>
<li>Your business process is unusual and plugins would force you to change it.</li>
<li>You need to connect to internal software or several outside systems.</li>
<li>You expect the product to grow for years and want full control of the code.</li>
</ul>
<h2>What about speed and security?</h2>
<p>Both can be fast, and both can be slow. A WordPress site with a light theme and a few good plugins performs well. One with forty plugins usually does not. A custom site carries less unused code, but only if it is built with care.</p>
<p>Security follows the same pattern. WordPress is a common target because it is so widely used, and most problems come from outdated plugins and weak passwords. Custom code is less of a target, but its safety depends entirely on the people who write and maintain it.</p>
<h2>Three questions to ask before deciding</h2>
<ol>
<li>Who will update the website every week?</li>
<li>Is there a feature we need that no existing plugin does well?</li>
<li>What is our budget for the next two years, not only for the launch?</li>
</ol>
<p>Still unsure? Read more about our <a href="/services/wordpress-development">WordPress development</a> and <a href="/services/web-development">custom web development</a>, or <a href="/contact">tell us about your project</a> and we will give you an honest recommendation.</p>',
  '/uploads/blogs/wordpress-vs-custom.jpg',
  '["Web Development"]', '["WordPress", "custom development", "website planning"]', 'Rodez Web Technologies',
  '2026-12-14 10:00:00', '4 min read', 'published',
  'WordPress vs Custom Development: How to Choose',
  'WordPress or a custom-built website? Compare cost, launch time, speed, security and upkeep, with three questions that make the choice easier.'
),
(
  'How to Make Your Website Faster: A Practical Guide',
  'how-to-make-your-website-faster',
  'A slow website loses visitors before they read a word. Learn how to measure your speed, what Core Web Vitals mean and which fixes make the biggest difference.',
  'A slow website loses visitors before they read a word. Learn how to measure your speed, what Core Web Vitals mean and which fixes make the biggest difference.',
  '<p>Nobody waits for a slow website. If a page takes too long on a phone, people go back and choose the next result. The good news is that a few common problems cause most of the delay, and they can be fixed.</p>
<h2>Measure first</h2>
<p>Open <a href="https://pagespeed.web.dev/">Google PageSpeed Insights</a>, enter your address and look at the mobile result. Test your home page and one important inner page, such as a service or product page. Write the numbers down so you can compare later.</p>
<h2>What Core Web Vitals mean</h2>
<p>Google uses three measurements to describe how a page feels to a real visitor:</p>
<ul>
<li><strong>LCP (Largest Contentful Paint):</strong> how long the main content takes to appear. Aim for 2.5 seconds or less.</li>
<li><strong>INP (Interaction to Next Paint):</strong> how quickly the page reacts when someone taps or clicks. Aim for 200 milliseconds or less. INP replaced the older FID measurement in 2024.</li>
<li><strong>CLS (Cumulative Layout Shift):</strong> how much the page jumps around while loading. Aim for 0.1 or less.</li>
</ul>
<h2>Fix your images</h2>
<p>Images are often the heaviest part of a page, so start here.</p>
<ul>
<li>Resize pictures to the size they are shown at. A 4000-pixel photo in a small card is wasted data.</li>
<li>Save photos as WebP or AVIF, which are usually much smaller than PNG or JPG.</li>
<li>Load images further down the page only when the visitor scrolls to them.</li>
<li>Set the width and height, so the page does not jump when they appear.</li>
</ul>
<h2>Remove what you do not use</h2>
<p>Chat widgets, sliders, old tracking codes and unused plugins all add weight. Go through the list and ask of each one: would anybody notice if it were gone? If not, remove it.</p>
<h2>Use caching and good hosting</h2>
<p>Caching keeps a ready copy of your files, so returning visitors load them at once. A content delivery network (CDN) stores copies closer to your visitors. If the server itself answers slowly, better hosting will do more than any other change.</p>
<h2>A simple order to follow</h2>
<ol>
<li>Test your pages and note the scores.</li>
<li>Compress and resize images.</li>
<li>Remove unused plugins and scripts.</li>
<li>Turn on caching.</li>
<li>Test again, then look at hosting if it is still slow.</li>
</ol>
<p>Check again every few months, because new content slowly adds weight. If you would like someone to find the bottlenecks for you, <a href="/contact">get in touch with our team</a>.</p>',
  '/uploads/blogs/website-speed.jpg',
  '["Web Development"]', '["website speed", "Core Web Vitals", "performance"]', 'Rodez Web Technologies',
  '2026-12-15 10:00:00', '4 min read', 'published',
  'How to Make Your Website Faster: A Practical Guide',
  'Learn how to test your website speed, what Core Web Vitals (LCP, INP, CLS) mean, and which fixes to make first for a faster site.'
),
(
  'SEO for Small Businesses: Where to Start and What to Ignore',
  'seo-for-small-businesses',
  'SEO does not have to be complicated. Follow these practical steps to help local customers find you on Google, and skip the tactics that waste your time.',
  'SEO does not have to be complicated. Follow these practical steps to help local customers find you on Google, and skip the tactics that waste your time.',
  '<p>Search engine optimisation, or SEO, means helping Google understand your website so that it can show it to the right people. Most small businesses do not need advanced tricks. They need the basics done properly.</p>
<h2>1. Set up your Google Business Profile</h2>
<p>If you serve customers in a particular area, do this first. It is free, and it can put you on Google Maps and in local results. Add your correct name, address, phone number, opening hours and real photos. Ask happy customers for reviews, and reply to them.</p>
<h2>2. Find out what customers search for</h2>
<p>Write down the questions customers ask you on the phone. Type them into Google and look at the suggestions and the “People also ask” box. These are real searches, in the words your customers use.</p>
<h2>3. Give every service its own page</h2>
<p>One page that lists ten services rarely ranks well for any of them. A separate page for each service lets you explain it properly: what is included, who it is for, how it works and how to get started.</p>
<h2>4. Write clear titles and descriptions</h2>
<p>The page title is what people see in the search results. Say what the page is about and where you work, for example “Kitchen Renovation in Dehradun”. Keep each title different, and write for people rather than for a list of keywords.</p>
<h2>5. Get the technical basics right</h2>
<ul>
<li>The site works well on a phone.</li>
<li>Pages load quickly.</li>
<li>The address starts with https.</li>
<li>Pages link to each other in a sensible way.</li>
<li>A sitemap is submitted in Google Search Console, which is free.</li>
</ul>
<h2>What to ignore</h2>
<ul>
<li><strong>Guaranteed first position.</strong> Nobody controls Google’s results, so nobody can promise this.</li>
<li><strong>Cheap packages of backlinks.</strong> They break Google’s spam policies and can hurt your site.</li>
<li><strong>Repeating the same keyword</strong> in every sentence. It reads badly and does not help.</li>
</ul>
<h2>How long does it take?</h2>
<p>Expect months rather than days, especially for a new website or a competitive market. Use Search Console to check which searches show your site and how many people click. Steady improvement there is a better sign than one day at the top.</p>
<p>Want a clear plan for your business? Have a look at our <a href="/services/digital-marketing">digital marketing services</a> or <a href="/contact">ask us a question</a>.</p>',
  '/uploads/blogs/seo-small-business.jpg',
  '["Digital Marketing"]', '["SEO", "local SEO", "Google Business Profile"]', 'Rodez Web Technologies',
  '2026-12-16 10:00:00', '4 min read', 'published',
  'SEO for Small Businesses: Where to Start',
  'A practical SEO guide for small businesses: Google Business Profile, service pages, titles and technical basics, plus the tactics to avoid.'
),
(
  'A Simple Social Media Plan for Busy Business Owners',
  'simple-social-media-plan-for-business-owners',
  'You do not need to post every day on every platform. Use this simple weekly plan to choose the right channel, create useful posts and see what works.',
  'You do not need to post every day on every platform. Use this simple weekly plan to choose the right channel, create useful posts and see what works.',
  '<p>Most business owners start on social media with energy, post every day for two weeks, and then stop. The problem is rarely the content. It is a plan that asks for too much time. Here is one you can keep up.</p>
<h2>Choose one or two platforms</h2>
<p>Go where your customers already are, not where the newest trend is.</p>
<ul>
<li><strong>Instagram</strong> suits products, food, fashion, interiors and anything visual.</li>
<li><strong>Facebook</strong> works well for local services and community groups.</li>
<li><strong>LinkedIn</strong> is the natural choice if you sell to other businesses.</li>
<li><strong>YouTube</strong> is good for tutorials and demonstrations that people search for later.</li>
</ul>
<h2>Rotate four kinds of posts</h2>
<ol>
<li><strong>Teach:</strong> answer one question customers often ask.</li>
<li><strong>Show:</strong> a finished project, a product in use, or a before and after.</li>
<li><strong>Introduce:</strong> the people and the process behind your work.</li>
<li><strong>Offer:</strong> a service, a product or a clear invitation to get in touch.</li>
</ol>
<p>With three posts a week, only one needs to be an offer. People follow accounts that are useful, not ones that only sell.</p>
<h2>Prepare a week in one sitting</h2>
<p>Set aside an hour or two on the same day each week. Choose the topics, take the photos, write the captions and schedule everything. Meta Business Suite does this for Facebook and Instagram at no cost. The rest of the week, you only need to reply to people.</p>
<h2>Reply quickly</h2>
<p>A comment or message is often a customer who is ready to buy. Check twice a day, and save answers to common questions so that you can respond in seconds.</p>
<h2>Measure what matters</h2>
<p>Likes are pleasant, but they do not pay the bills. Once a month, look at:</p>
<ul>
<li>messages and enquiries you received,</li>
<li>clicks through to your website,</li>
<li>posts that people saved or shared.</li>
</ul>
<p>Make more of what brings enquiries, and quietly drop what does not.</p>
<h2>When to use paid ads</h2>
<p>Wait until you know which posts people respond to. Then put a small budget behind one of those, aimed at your own area, and send people to a page with one clear next step.</p>
<p>If you would rather hand this over, our <a href="/services/digital-marketing">digital marketing team</a> can plan and run it for you. <a href="/contact">Tell us about your business</a> to get started.</p>',
  '/uploads/blogs/social-media-plan.jpg',
  '["Digital Marketing"]', '["social media", "content plan", "small business"]', 'Rodez Web Technologies',
  '2026-12-17 10:00:00', '4 min read', 'published',
  'A Simple Social Media Plan for Business Owners',
  'A weekly social media plan you can keep up: choose the right platform, rotate four kinds of posts, prepare in one sitting and measure enquiries.'
);
