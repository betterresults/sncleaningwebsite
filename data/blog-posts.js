// Seed posts shown when the CMS has nothing published yet.
// If a matching slug is later added in Supabase, that row wins.
const { servicePrice } = require('./prices');

// "From £26/hour" in data/prices.js becomes "£26 an hour" for post text.
const AIRBNB_FROM = (() => {
  const m = String(servicePrice('airbnb-cleaning') || '').match(/£(\d+(?:\.\d+)?)\/hour/);
  if (!m) throw new Error('Airbnb from price in data/prices.js is not in the From £N/hour form');
  return '£' + m[1] + ' an hour';
})();

const seed = [
  {
    // Silvia's own account (2 Dec 2026). The £30 and £50 to £60 figures are what
    // some hosts and managers asked for, not our prices. Our from price is read
    // from data/prices.js. Never name or describe a client.
    slug: 'why-we-said-no-to-cheap-airbnb-changeovers',
    title: 'Why we said no to cheap Airbnb changeovers',
    excerpt:
      'What some hosts and property managers ask us to do on a turnover, why we turn it down, and what a fair Airbnb changeover should include.',
    meta_title: 'Why we said no to cheap Airbnb changeovers',
    meta_description:
      'Silvia on why SN Cleaning Services turns down rushed Airbnb changeovers, what a fair turnover includes and how hosts can choose a cleaning partner.',
    cover_image: '/images/services/airbnb.jpg',
    published: true,
    published_at: '2026-12-02T09:00:00.000Z',
    updated_at: '2026-12-02T09:00:00.000Z',
    content: `
<p>Hosts and property managers ask us for all sorts of things, and most of it is perfectly reasonable. Some of it we turn down. I want to explain why, because I think it matters to every host who cares about their reviews, and to every guest who has ever pulled back a duvet and wondered.</p>

<h2>I used to love Airbnb as a guest</h2>
<p>I was a big Airbnb fan. Given the choice, I would book an Airbnb over a hotel every time. You get a real home, a kitchen, a neighbourhood to explore, and often a lovely host.</p>
<p>Over the last few years the quality has dropped. I have stayed in beautiful properties in amazing locations where the cleaning was poor and the linen smelled. I could not sleep. It did not matter how good the view was or how nice the furniture looked, that is what I remembered when I left. Honestly, I am now close to going back to hotels.</p>
<p>I clean for a living. If that is how I feel as a guest, your guests feel it too, even if they cannot always say exactly what was wrong.</p>

<h2>What some hosts and managers ask us for</h2>
<p>Here is what I get asked by some property managers and hosts. Quote a three bedroom flat as a one and a half hour clean. Confirm the cleaning plus all the linen and towels for about £30 for the whole changeover. Others offer £50 to £60 for linen, towels and cleaning on a three bedroom property.</p>
<p>They will find someone. But do you think those linens are actually clean?</p>
<p>Think about what that money has to cover. Every bed stripped. Every set of sheets, duvet covers, pillowcases and towels washed, properly dried and ironed. A kitchen, a bathroom and three bedrooms cleaned to the point where a guest finds nothing. Travel to the property. A cleaner's fair pay. It does not add up, so something gets skipped, and it is usually the thing the guest notices first.</p>
<p>Some went further. They asked us not to change the sheets after a one night stay. Just make the bed look done, maybe give it a quick iron, and move on to the next room.</p>

<h2>Why we said no</h2>
<p>We said no. We choose the companies and landlords we work with, the same way they choose us.</p>
<p>A bed that looks changed is not a changed bed. The next guest is sleeping in someone else's sheets, and they have no way of knowing. I could not send our team to do that, and I would not want to stay in a property where it happens.</p>
<p>A one and a half hour slot for a three bedroom turnover is the same problem. In my experience an Airbnb turnover is like an end of tenancy clean every single time. You have to check everything and move everything: under the beds, inside the wardrobes, the fridge, the washing machine, the dishwasher. That takes the time it takes. Squeeze it, and the cleaner rushes, and the guest finds the hair in the shower.</p>
<p>I am not judging the hosts who ask. Margins are tight, platforms charge fees, and the cheapest quote is tempting. But the cost does not disappear. The guest pays it first, with a bad night's sleep. Then the host pays it, with a cleanliness review that sits on the listing for every future guest to read. If you want to put a number on that, the <a href="/airbnb-host-guide/#calculator">poor cleaning cost calculator</a> in our Airbnb host guide works it out from your own figures.</p>

<h2>What a fair Airbnb turnover includes</h2>
<p>A fair turnover is a full reset of the property for the next guest, with fresh linen and towels every time. This is what our team works through on every changeover:</p>
<ul>
  <li>Kitchen: used dishes washed and put away, surfaces and appliances wiped, bins emptied and relined, guest leftovers cleared from the fridge.</li>
  <li>Bathroom: toilet, shower or bath and sink cleaned and disinfected, including limescale, floors mopped and fresh towels laid out.</li>
  <li>Bedrooms and living areas: used bedding stripped, beds remade hotel style with fresh linen, floors vacuumed and mopped, surfaces and skirting dusted, and a check under beds and inside wardrobes for anything left behind.</li>
  <li>A final walkthrough: thermostat, lights, blinds and the welcome guide reset to your house rules, and windows and locks checked.</li>
  <li>On request: restocking from your own supply with a low stock alert, a photo checklist of key areas, and a report of any damage, stains or maintenance issues before the next guest arrives.</li>
</ul>
<p>The full list is on our <a href="/airbnb-turnover-cleaning-checklist/">Airbnb turnover cleaning checklist</a>. We plan the time around the size of the property and your check out and check in times, and we usually send a team when a turnover needs 6 hours or more. Our Airbnb turnovers start from ${AIRBNB_FROM}, per cleaner, with a 2 hour minimum and cleaning products included. The booking form shows your exact price before you confirm, and if something we cleaned is missed, our 24 hour re clean guarantee means we come back at no extra cost.</p>

<h2>How to choose your cleaning partner</h2>
<p>Your cleaning provider is actually your partner, and you need to be sure you choose them right. Nobody leaves a bad review because there was no tea. They will leave one for bad cleaning, a bad smell or sheets that are not clean.</p>
<p>Before you hand over the keys, ask a few plain questions. Are the cleaners the company's own trained team, or subcontractors? Do they change every bed and every towel after every stay, including one night stays? How long do they plan for your property, and why? What happens if a guest finds something they missed, or if a cleaner cannot make it on the day?</p>
<p>Be wary of a price per changeover that could not possibly cover a proper clean and a full linen change, and walk away from anyone who suggests a bed can be made to look changed. At SN Cleaning Services every turnover is done by our own trained, insured, DBS checked team, never subcontractors.</p>
<p>Cleaning is the most important thing you can control, but it is not the only one. Linen, a fresh smell, the basics in the kitchen, a small welcome and a good welcome book all add up. I go through each of them in our <a href="/airbnb-host-guide/">Airbnb host guide</a>, and you can print the <a href="/downloads/sn-cleaning-services-airbnb-host-guide.pdf">free Airbnb host guide PDF</a>, with a welcome book template to fill in and leave in the property.</p>
<p>If you host in London or Essex and want turnovers done properly, <a href="https://app.sncleaningservices.co.uk/book/sn-cleaning-services/airbnb-cleaning">get a quote for Airbnb cleaning</a>. You see the price in the booking form before you confirm.</p>
`
  },
  {
    slug: 'end-of-tenancy-what-gets-checked',
    title: 'End of tenancy: what actually gets checked',
    excerpt:
      'Inventories are picky. Here is what we clean for a move out in London and Essex, and what we need from you before the day.',
    meta_title: 'End of tenancy: what actually gets checked',
    meta_description:
      'What letting agents and inventory clerks check on move out in London and Essex, what is not included, and how the 7 day re clean guarantee works.',
    cover_image: '/images/services/tenancy.jpg',
    published: true,
    published_at: '2026-09-14T09:00:00.000Z',
    updated_at: '2026-11-28T09:00:00.000Z',
    content: `
<p>An end of tenancy clean is not a tidy up. Inventory clerks look behind the toilet, inside cupboards and along skirting. If those are still greasy or dusty, it shows up on the report, even if the rest of the flat looks fine.</p>
<p>We do this work across London and Essex with our own staff, not a last minute subcontractor. Below is what we actually treat as part of a move out clean, and what we need you to tell us so the quote is honest.</p>

<h2>What we usually include</h2>
<ul>
  <li>Kitchen: inside cupboards and drawers, the fridge and freezer, the hob, the extractor and the microwave, plus worktops and cupboard fronts.</li>
  <li>Bathrooms: limescale on taps and screens, the toilet base, and the floor edges people miss.</li>
  <li>All rooms: carpets vacuumed and hard floors washed, skirting boards, switches, internal doors and radiators.</li>
  <li>Windows: the inside of the windows and all internal glass. Outside windows are not included.</li>
  <li>Carpets: a thorough vacuum. Professional carpet cleaning is a separate service, which you can add if the tenancy agreement asks for it.</li>
</ul>
<p>We bring the supplies. If the property is empty, say so, that is the easiest day for us. If furniture is still in, we work around it, but we cannot move a whole house.</p>

<h2>What we need from you</h2>
<ul>
  <li>Postcode and property type (flat, house, how many bedrooms and bathrooms).</li>
  <li>Whether it is empty, and how we get in (key, agent, you on site).</li>
  <li>Anything the inventory flagged last time, oven, mould, carpet stains.</li>
  <li>Checkout date, so we book before the clerk, not after.</li>
</ul>
<p>To see your price straight away, use our instant price booking form: click <a href="https://app.sncleaningservices.co.uk/book/sn-cleaning-services/end-of-tenancy-cleaning">Get a quote</a>, enter your postcode and email, and the booking form shows your exact price before you confirm.</p>
<p><a href="/blog/how-we-quote-a-clean/">How we quote a clean</a> explains what happens after you send these details.</p>

<h2>Our deposit back guarantee</h2>
<p>Every end of tenancy clean comes with our deposit back guarantee. It covers everything related to the cleaning you booked. If the agent or landlord isn't happy with an area we cleaned, we come back and clean it again for free. It can't cover services you didn't book: for example, the standard clean includes vacuuming the carpets, so if the agent asks for professional carpet cleaning and it wasn't booked, that isn't covered.</p>
<h2>What letting agents and inventory clerks look at</h2>
<p>An inventory clerk does not glance at the hallway and leave. The check follows the rooms. In the kitchen they open cupboards and drawers, look in the fridge and freezer, and look at the hob, the extractor and the microwave. In the bathrooms they look for limescale. Around the home they look at internal glass, skirting boards, doors, switches and radiators, then at carpets and hard floors.</p>
<p>That is the same list our end of tenancy clean works through. The fridge and freezer are cleaned when they are empty and switched off, so they can be defrosted. If furniture is still in the home, every wardrobe, chest of drawers, bed and sofa has to be cleaned inside, on top and underneath, and furniture has to be moved to clean behind it. An empty home is the straightforward day. If you still live there on the day, tell us, and we work around what is left.</p>
<p>The published from price is for the size of the home. A furnished two bedroom flat is £275. An unfurnished two bedroom flat is £229. A furnished three bedroom house is £365. The full list, including flats and houses and what a second bathroom adds, is on the <a href="/end-of-tenancy-cleaning/prices/">end of tenancy cleaning prices</a> page. The price you confirm is the one the booking form shows for your home.</p>

<h2>What is not included</h2>
<p>Outside windows are not included. We clean the inside of the windows and all internal glass. Washing whole walls is not part of the clean. We check the walls and remove marks where we can. If there are a lot of marks, removing them is an additional charge.</p>
<p>Carpets are vacuumed as part of the clean. Professional carpet cleaning is separate. You add it when the inventory or the tenancy agreement asks for it, or when the carpets need more than a vacuum.</p>

<h2>Oven cleaning is an add on</h2>
<p>Oven cleaning is an optional add on. It is not part of the from price, and it is not a standalone oven cleaning service. You choose your oven type, or no oven, when you book, because a single oven takes far less time than a double oven, a range or an AGA, and some homes do not need it at all. The price shows in your total before you confirm. On the prices page the published add on figures are single £49, double £79, range £98 and AGA £129.</p>

<h2>The 7 day re clean guarantee</h2>
<p>The re clean guarantee is 7 days on an empty end of tenancy clean, because the home is empty and the agent or landlord needs time to inspect. Tell us within 7 days, through your account or on WhatsApp, ideally with a photo or the agent's note. We come back and clean that area again for free.</p>
<p>The deposit back guarantee covers the clean you booked. If the agent says an area we cleaned is not clean enough, we return and clean it again at no extra cost. It covers what was booked. It does not cover a service you did not book. The standard clean includes vacuuming the carpets, so if the agent asks for professional carpet cleaning and it was not booked, that is not covered.</p>
<p>Same day and Sunday cleans are £50 extra. Key collection is free within one mile of the property, £15 up to three miles and £25 up to five miles. There is no VAT to add, because SN Cleaning Services is not VAT registered.</p>
<p>Work through the <a href="/end-of-tenancy-cleaning-checklist/">end of tenancy cleaning checklist</a> before the inspection if you want the room by room list in your hands. <a href="/end-of-tenancy-cleaning/">See what our end of tenancy clean covers</a>, or <a href="/contact/">send the postcode and checkout date</a> and we will come back with a price.</p>
`
  },
  {
    slug: 'how-we-quote-a-clean',
    title: 'How we quote a clean',
    excerpt:
      'See your price in our instant price booking form, or send a postcode and what you need and our team comes back with a quote. No payment to enquire.',
    meta_title: 'How SN Cleaning quotes work | London & Essex',
    meta_description:
      'How a cleaning quote is worked out in London and Essex: the size of the home, what a from price leaves out, and the exact price on the booking form.',
    cover_image: '/images/hero-living-room.jpg',
    published: true,
    published_at: '2026-09-08T09:00:00.000Z',
    updated_at: '2026-11-28T09:00:00.000Z',
    content: `
<p>The quickest way to see your price is our instant price booking form. Click <a href="https://app.sncleaningservices.co.uk/book/sn-cleaning-services/main-landing">Get a quote</a>, enter your postcode and email, and the booking form shows your exact price before you confirm.</p>
<p>If you would rather ask a person on our team, send us the details below and we will come back with a quote.</p>

<h2>What to send us</h2>
<ul>
  <li><strong>Postcode</strong>, so we know it is in London or Essex, or close enough that we can still do it.</li>
  <li><strong>The job</strong>, regular domestic, end of tenancy, Airbnb changeover, deep clean, after builders, carpets.</li>
  <li><strong>Size</strong>, bedrooms, bathrooms, and whether it is a flat or a house.</li>
  <li><strong>How often</strong>, one off, weekly, fortnightly, or a guest turnover.</li>
  <li><strong>Access</strong>, you in, key safe, agent. Stairs, parking, pets if they matter.</li>
</ul>
<p>A photo of the kitchen or bathroom helps when the job is a deep clean or a move out. It is optional.</p>

<h2>When you hear back</h2>
<p>Most weekday enquiries get a quote the same day. Evenings and weekends, the next working day. You can also call or WhatsApp if that is quicker.</p>
<p>There is nothing to pay to enquire. If the date works, we book it. If we cannot cover the postcode or the slot, we say so, we would rather be straight than take a job we cannot do well.</p>

<h2>What the price covers</h2>
<ul>
  <li>Our own DBS checked, insured staff, not a gig app sending whoever is free.</li>
  <li>We bring professional products and kit.</li>
  <li>If we miss something, tell us within 24 hours (7 days for end of tenancy and other empty properties) and we come back and re clean it free.</li>
</ul>
<p>Weekly and fortnightly visits are usually less per clean than a one off, because we already know the property. The booking form shows your exact price before you confirm.</p>
<p>Not sure how often you need us? Read <a href="/blog/weekly-fortnightly-or-one-off/">weekly, fortnightly, or a one off?</a></p>
<h2>What changes the price</h2>
<p>Two things move the price more than anything else: the size of the home, and what you choose to have cleaned. A one bedroom flat is not the same job as a three bedroom house. A furnished home takes longer than an empty one, because furniture is cleaned inside, on top and underneath, and it has to be moved to clean behind it. Bathrooms, ovens and blinds are chosen on the booking form so you pay for what the home actually has.</p>
<p>The from price on a service page is the starting figure, not a flat fee for every home. The booking form adds up your choices and shows the total before you confirm. Nothing is added on after that for a job that matches what you booked.</p>

<h2>Published examples from the end of tenancy price list</h2>
<p>End of tenancy cleaning is priced by the size of the home and whether it is furnished. Three published examples: a furnished two bedroom flat is £275, an unfurnished two bedroom flat is £229, and a furnished three bedroom house is £365. Those figures, and the rest of the flats and houses, are on the <a href="/end-of-tenancy-cleaning/prices/">end of tenancy cleaning prices</a> page. A second bathroom is extra, and the page shows that too. Prices are the same in London and Essex, so a move out is priced the same way whether you book <a href="/end-of-tenancy-cleaning/romford/">end of tenancy cleaning in Romford</a> or <a href="/end-of-tenancy-cleaning/westminster/">end of tenancy cleaning in Westminster</a>.</p>

<h2>What is not in a from price</h2>
<p>Oven cleaning is an optional add on. It is not part of the from price. You choose your oven type, or no oven, when you book. Professional carpet cleaning is also an add on you choose. Carpets are vacuumed on an end of tenancy clean. A professional carpet clean is a separate service, added when you want it or booked on its own, as with our <a href="/carpet-cleaning-services/havering/">carpet cleaning in Havering</a>.</p>
<p>Same day or Sunday is £50 extra on an end of tenancy clean. Saturdays and other weekdays are the normal price. Keys are separate from the clean itself: collection and return is free within one mile of the property, £15 up to three miles, and £25 up to five miles. Further than that, get in touch first.</p>

<h2>Domestic and deep clean quotes are per hour</h2>
<p>Domestic cleaning and deep cleaning are not priced from a size list. They are quoted per hour. Domestic cleaning starts from £23 an hour, with a 3 hour minimum, and cleaning products are included. Deep cleaning starts from £27 an hour, the same from rate whether you book <a href="/deep-house-cleaning/havering/upminster/">deep cleaning in Upminster</a> or <a href="/deep-house-cleaning/islington/">deep cleaning in Islington</a>. There is no separate prices page for those two. The booking form quotes the visit from the hours you choose, and you see the figure before you confirm. A regular weekly or fortnightly visit can cost less per hour than a one off, because we already know the property. The form shows the exact price either way.</p>
<p>There is no VAT to add. SN Cleaning Services is not VAT registered, so the price you see is the price you pay. If we miss something, tell us within 24 hours on a home you live in, or within 7 days on an empty end of tenancy clean or an empty after builders clean, and we come back and re clean that area free.</p>
<p><a href="/contact/">Request a quote</a>. A postcode and a line about the property is enough to start.</p>
`
  },
  {
    slug: 'weekly-fortnightly-or-one-off',
    title: 'Weekly, fortnightly, or a one off?',
    excerpt:
      'A short guide to picking the right rhythm for a London or Essex home, and when a one off still makes more sense.',
    meta_title: 'Weekly vs fortnightly vs deep clean | SN Cleaning',
    meta_description:
      'How to choose a weekly clean, a fortnightly visit or a one off in London and Essex, what a regular visit covers, and when the 24 hour re clean applies.',
    cover_image: '/images/services/domestic.jpg',
    published: true,
    published_at: '2026-08-25T09:00:00.000Z',
    updated_at: '2026-11-28T09:00:00.000Z',
    content: `
<p>People usually come to us for one of three reasons: they want the house kept on a rhythm, they are moving, or they have let it go for a while and need a proper reset. Those are different jobs. Booking the wrong one is how you end up paying for a deep clean every week, or wondering why a regular visit did not touch the oven.</p>

<h2>Weekly</h2>
<p>Best if you work long days, have children or pets, or simply want bathrooms and kitchens kept on top of. We try to send the same cleaner each time so they already know the house. The visit is maintenance, surfaces, floors, bathrooms, kitchen, not emptying the oven every week unless you ask.</p>

<h2>Fortnightly</h2>
<p>The most common booking for a busy two person flat or a family that still does a bit themselves. Dust and bathrooms do not get away from you, but you are not paying for a visit you do not need. If a fortnight starts to feel tight, we can move you to weekly. If it feels like overkill, drop to monthly or book one offs.</p>

<h2>A one off or deep clean</h2>
<p>Use this after a winter of neglect, before guests, after builders, or when you are moving in or out. It is slower, heavier work: ovens, limescale, skirting, insides of cupboards if they are empty enough to do. A regular weekly slot will not replace that in a single visit.</p>
<p>End of tenancy and after builders are their own services, not a slightly longer domestic clean. Say which one you need when you enquire.</p>

<h2>How we decide with you</h2>
<p>Tell us the postcode, how the house is used, and what is bothering you. We will quote the job you described, not upsell a package on the page. Recurring visits are discounted against a one off of the same size; the exact figure is in the quote.</p>
<p><a href="/blog/how-we-quote-a-clean/">How we quote a clean</a> explains what to send us. And if you want the household to share the jobs between visits, see <a href="/getting-the-whole-family-involved-in-cleaning-chores/">getting the whole family involved in cleaning chores</a>.</p>
<h2>What each option is</h2>
<p>A weekly visit keeps a lived in home on a rhythm. It suits long working days, children or pets, or anyone who wants the kitchen and bathrooms kept on top of. A fortnightly visit is the common choice for a busy flat or a family that still does some of the work themselves. Dust and bathrooms do not get away from you, and you are not paying for a visit you do not need. A one off is a single visit: after a long gap, before guests, or when you want a reset without signing up to a regular day. A deep clean is that heavier one off. It reaches the areas a regular visit does not. End of tenancy and after builders are their own services, not a slightly longer domestic clean.</p>

<h2>How the price per hour compares</h2>
<p>Domestic cleaning starts from £23 an hour, with a 3 hour minimum, and products are included. Deep cleaning starts from £27 an hour. A regular weekly or fortnightly visit can cost less per hour than a one off of the same size, because we already know the home. Weekly, fortnightly and monthly visits are discounted against a one off. The booking form shows the exact price before you confirm. There is no VAT to add.</p>

<h2>The same cleaner where we can</h2>
<p>We try to send the same cleaner each time on a regular visit, so they already know the house, the products you prefer and where things live. The team is ours: trained, insured and DBS checked. We do not send subcontractors. We bring the supplies unless you ask us to use yours.</p>

<h2>What a regular visit covers</h2>
<p>A regular domestic visit covers kitchens, bathrooms, living areas and bedrooms, kept to a checklist. It also covers what is often skipped: under sofa cushions, small furniture moved, and under rugs. It is maintenance of a home you live in, not an empty property handed back to an agent. The checklist is the same wherever we work, so <a href="/domestic-cleaning/richmond/">domestic cleaning in Richmond</a> covers the same ground as <a href="/domestic-cleaning/hammersmith-and-fulham/">domestic cleaning in Hammersmith and Fulham</a>. If a fortnight starts to feel tight, we can move you to weekly. If it feels like too much, you can drop the rhythm or book one offs instead.</p>

<h2>The oven on a regular visit</h2>
<p>A regular visit wipes the oven exterior and the control panel. Inside the oven is an add on, not part of the from price, and it is not a standalone oven cleaning service. You choose it when you book if you want the inside done, and the form shows that price before you confirm. A regular visit will not empty and detail an oven unless you have asked for that add on.</p>

<h2>The 24 hour re clean guarantee</h2>
<p>The re clean guarantee is 24 hours on a domestic clean, because the home is lived in. After that, a missed spot cannot be told apart from everyday use. Tell us within 24 hours, through your account or on WhatsApp, ideally with a photo. We come back and re clean that area free of charge. A deep clean of a home you live in uses the same 24 hour window. An empty end of tenancy clean, or an empty after builders clean, is 7 days, because nobody is living there and an agent may need time to look.</p>
<p>Read <a href="/domestic-cleaning/">domestic cleaning</a> for the service itself, or <a href="/deep-house-cleaning/">deep house cleaning</a> if the home needs the heavier reset. <a href="/contact/">Request a quote</a> with the postcode and how you want the visits spaced.</p>
`
  }
];

// Posts written in the website editor (/admin), saved in content/editor/.
module.exports = seed.concat(require('../lib/editor-content').editorPosts('post'));
