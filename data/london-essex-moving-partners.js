// Trusted Moving Partners in London and Essex (Dana, bot task 169, KPIs 7593b7fef097, 25 Dec 2026).
// A resource page for end of tenancy and move in customers, approved by Silvia as "Trusted Moving Partners".
// Every business, area and URL below is exactly as in Dana's brief (all checked HTTP 200 on 25 Dec 2026).
// Outbound links are rel="noopener" only: no nofollow, sponsored or ugc (Otto needs them for link swaps).
// No logos, ratings, phone numbers or claims about these businesses beyond the brief. No prices on this page.

const PATH = '/london-essex-moving-partners/';

module.exports = {
  PATH,
  ROUTE: '/london-essex-moving-partners',
  PUBLISHED: '2026-12-25',
  PUBLISHED_LABEL: '25 December 2026',
  TITLE: 'Trusted Moving Partners London & Essex | SN Cleaning',
  META_DESCRIPTION: 'Independent removals, self storage and inventory clerks across London and Essex, grouped by area, for customers planning a move or an end of tenancy clean.',
  H1: 'Trusted Moving Partners in London and Essex',
  BOOK_SLUG: 'end-of-tenancy-cleaning',
  heroLead: 'If you are moving out or moving into a home in London or Essex, you may also need removals, self storage or an inventory clerk. This page lists independent local businesses, grouped by area, alongside our own end of tenancy cleaning.',
  heroProof: 'SN Cleaning Services has been in business for 12 years, is rated 5.0 on Google, and uses our own trained, insured and DBS checked team.',
  intro: 'Our end of tenancy and move in customers often need reliable independent local removals, self storage and inventory clerks. The businesses below are independent firms in London and Essex. They are not cleaning companies. SN Cleaning Services cleans the empty home. Empty homes have a 7 day re clean: if the agent flags anything cleaning related within 7 days, tell us and we come back and re clean it.',
  groups: [
    {
      id: 'brentwood-epping',
      heading: 'Brentwood and Epping',
      partners: [
        { name: "Pretlove's Removals & Storage", type: 'Removals and storage', url: 'https://www.pretloves.com/' },
        { name: 'Removals Brentwood', type: 'Removals', url: 'https://www.removalsbrentwood.co.uk/' },
        { name: 'Clapgate Self Storage', type: 'Self storage', url: 'https://www.clapgateselfstorage.co.uk/' },
        { name: 'Kings Removals', type: 'Removals', place: 'North Weald and Epping', url: 'https://kingsremovals.co.uk/' }
      ]
    },
    {
      id: 'chelmsford-witham-billericay',
      heading: 'Chelmsford, Witham and Billericay',
      partners: [
        { name: 'Chelmsford Removals', type: 'Removals', url: 'https://www.chelmsfordremovals.co.uk/' },
        { name: 'DOVESTORE Self Storage', type: 'Self storage', place: 'Chelmsford', url: 'https://dovestore.co.uk/' },
        { name: 'Essex Self Store', type: 'Self storage', place: 'Witham', url: 'https://www.essexselfstore.com/' },
        { name: 'Billericay Removals & Storage', type: 'Removals and storage', url: 'https://billericayremovals.co.uk/' },
        { name: 'Trio Surveys and Compliance Limited', type: 'Independent inventory clerks', url: 'https://www.trio-surveys.com/' }
      ]
    },
    {
      id: 'southend-colchester',
      heading: 'Southend and Colchester',
      partners: [
        { name: 'GB Inventory Services', type: 'Independent inventory clerks', place: 'Southend', url: 'https://gbinventoryservices.co.uk/' },
        { name: 'Estuary Inventory', type: 'Independent inventory clerks', place: 'Southend', url: 'https://www.estuaryinventory.co.uk/' },
        { name: 'Essex House Removals', type: 'Removals', place: 'Southend', url: 'https://essexhouseremovals.com/' },
        { name: 'Specialist Inventory Services', type: 'Independent inventory clerks', place: 'Colchester', url: 'https://www.specialistinventoryservices.com/' },
        { name: 'Hills Self Storage', type: 'Self storage', place: 'Colchester', url: 'https://www.hills-selfstorage.co.uk/' }
      ]
    },
    {
      id: 'ilford-romford-east-london',
      heading: 'Ilford, Romford, East London and Canary Wharf',
      partners: [
        { name: 'Simplified Inventories', type: 'Independent inventory clerks', place: 'Ilford', url: 'https://www.simplifiedinventories.com/' },
        { name: 'Removals London', type: 'Removals', place: 'Ilford', url: 'https://removallondon.co.uk/' },
        { name: 'London House Removals', type: 'Removals', place: 'Walthamstow', url: 'https://londonhouseremovals.com/' },
        { name: 'Dock Inventories', type: 'Independent inventory clerks', place: 'East London and Docklands', url: 'https://dockinventories.co.uk/' },
        { name: 'Inventory One', type: 'Independent inventory clerks', place: 'Canary Wharf', url: 'https://inventory.one/' },
        { name: 'Choice Inventory', type: 'Independent inventory clerks', place: 'London', url: 'https://choiceinventory.co.uk/' }
      ]
    }
  ],
  invite: {
    heading: 'Are you an independent London or Essex moving business?',
    text: 'If you are an independent removals, self storage or inventory business in London or Essex, contact SN Cleaning Services to be listed on this page, or to ask for a free co branded Moving Day and Check Out checklist.'
  },
  closing: {
    heading: 'Planning the clean around your move?'
  }
};

// Every partner in page order, for the ItemList schema (it matches the visible list).
module.exports.allPartners = () => module.exports.groups.flatMap((g) => g.partners);
