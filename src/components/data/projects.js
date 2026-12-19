export const projects = [
  {
    id: 'city-to-city-urban-policy',
    title: 'City-to-City Learning Through Urban Policy Analysis',
    image: '/projects/thesis-project/banner.jpg',
    techStack: ['Python', 'R', 'Structural Topic Modeling', 'Word2Vec', 'Shiny'],
    description:
      'Text-mining pipeline analyzing municipal ordinances from 22 Philippine cities to build an E-Governance Index and surface legislative themes.',
  },
  {
    id: 'b2b-partner-lifecycle',
    title: 'B2B Partner Lifecycle, Discount & Renewal Automation Engine',
    image: '/projects/b2b-partner-lifecycle/banner.jpg',
    techStack: ['Make.com', 'ClickUp API', 'QuickBooks Online API', 'OpenAI (AI routing agent)' ,'Google Docs API', 'Google Drive', 'Custom Webhooks', 'Gmail'],
    banner: '/projects/b2b-partner-lifecycle/banner.jpg',
    description:
      'Multi-scenario Make.com system running B2B Partner Program across five regional branches — from AI-driven intake routing through onboarding automation to QuickBooks-verified monthly renewal evaluation against a ₱1,000,000 spend threshold.',
    steps: [
      {
        anim: { variant: 'branch', nodes: ['ai', 'store', 'store', 'store', 'store','store'] },
        title: 'AI Branch Routing',
        description:
          'Webhook triggers on new partner task; AI reads the free-text location and classifies it into one of five branch codes based on sales territory, writing the result back to ClickUp.',
      },
      {
        anim: { variant: 'linear', nodes: ['email', 'clip'] },
        title: 'Onboarding Automation',
        description:
          'On approval, sets the renewal review date, sends a welcome email, and generates a personalized acknowledgement letter from a Google Docs template.',
      },
      {
        anim: { variant: 'linear', nodes: ['clip', 'remind'] },
        title: 'Document Delivery',
        description:
          'Exports the letter to PDF, attaches it to the ClickUp task, and posts a signature-reminder comment.',
      },
      {
        anim: { variant: 'merge', nodes: ['subscenario', 'subscenario','subscenario','subscenario','subscenario', 'qb'] },
        title: 'Monthly Spend Check',
        description:
          'Each branch subscenario calculates a dynamic date range and queries QuickBooks for year-to-date and prior-month invoice totals.',
      },
      {
        anim: { variant: 'branch', nodes: ['remind', 'renew','notrenew'] },
        title: 'Renewal-Month Routing',
        description:
          "Checks whether the current month is the partner's renewal month; if not, sends a routine progress-update email.",
      },
      {
        anim: { variant: 'linear', nodes: ['qb', 'record'] },
        title: 'Threshold Evaluation',
        description:
          'In the renewal month, compares total invoiced amount against the ₱1,000,000 threshold to decide renew vs. expire.',
      },
      {
        anim: { variant: 'branch', nodes: ['qb', 'email','notrenew'] },
        title: 'Renewal or Expiration',
        description:
          'If met: creates a new one-year task tagged "renewed," closes the old one, sends a confirmation. If not met: marks the partnership "ended" and sends an expiration notice.',
      },
    ],
    results: [
      {
        title: 'Zero Manual Audits',
        description: 'Replaced a manual monthly compliance review with a fully automated threshold check.',
      },
      {
        title: 'Faster Decisions',
        description: 'Renewal and revocation decisions that used to take days now resolve automatically each month.',
      },
    ],
  },
  {
    id: 'ghl-ordertime-paid-order-push',
    title: 'GoHighLevel to OrderTime Paid-Order Push',
    // No images yet: the card and banner fall back to a generated cover.
    // Add `image` and `banner` paths here once screenshots are ready.
    coverIcons: ['invoice', 'push', 'search', 'push', 'ordertime'],
    techStack: ['Make.com', 'GoHighLevel', 'OrderTime API', 'REST API', 'Webhooks'],
    description:
      'A live Make.com integration for a US vehicle-accessories manufacturer that turns paid GoHighLevel invoices and online-store purchases into OrderTime sales orders, so the team no longer re-keys paid orders by hand.',
    steps: [
      {
        anim: { variant: 'linear', nodes: ['invoice', 'webhook'] },
        title: 'Triggered by Payment, Not by Pipeline',
        description:
          'A GHL workflow fires when an invoice becomes Paid or Partially Paid. It watches invoice status rather than opportunity stage, because the team often creates invoices without linking them to an opportunity. Creating or editing an invoice on its own never touches OrderTime.',
      },
      {
        anim: { variant: 'merge', nodes: ['email', 'email', 'building', 'search', 'renew'] },
        title: 'Customer Matching Cascade',
        description:
          'The scenario looks for the customer in OrderTime by billing email, then shipping email, then company name, then full name (exact match first, then contains), so existing customers are reused instead of duplicated.',
      },
      {
        anim: { variant: 'branch', nodes: ['search', 'renew', 'pencil'] },
        title: 'Create the Customer if Missing',
        description:
          'If nothing matches, a new OrderTime customer is created from the GHL contact before the order is built.',
      },
      {
        anim: { variant: 'linear', nodes: ['invoice', 'push', 'ordertime'] },
        title: 'Sales Order Built in OrderTime',
        description:
          'A sales order is created with the line items and parts, quote number, contact details and shipping address. The address comes from the contact’s standard address fields, since those are what appear on GHL invoices.',
      },
      {
        anim: { variant: 'branch', nodes: ['invoice', 'clip', 'tools'] },
        title: 'Working Around Platform Limits',
        description:
          'OrderTime rejects negative prices on regular items, so negative invoice lines from change orders are mapped to OrderTime’s existing “Discount” item and the order still posts cleanly.',
      },
      {
        anim: { variant: 'linear', nodes: ['cart', 'push', 'ordertime'] },
        title: 'Store Orders Covered Too',
        description:
          'A separate flow pushes GHL online-store purchases into OrderTime as sales orders on payment, running alongside a shipping-notification automation for purchasing and the office.',
      },
      {
        anim: { variant: 'branch', nodes: ['ordertime', 'notify', 'notify', 'notify'] },
        title: 'The Right People Notified',
        description:
          'Each pushed order alerts sales and the owner, the bookkeeper, and purchasing/inventory, so everyone downstream knows a paid order is ready to fulfill.',
      },
    ],
    results: [
      {
        title: 'No More Re-Keying Paid Orders',
        description: 'Paid invoices and store purchases reach OrderTime automatically instead of being typed in by hand.',
      },
      {
        title: 'One-Way by Design',
        description: 'This push is the only write from GHL to OrderTime. Items, inventory and pricing stay owned by OrderTime and never get overwritten.',
      },
      {
        title: 'No Duplicate Customers',
        description: 'The four-step matching cascade reuses existing OrderTime customers before ever creating a new one.',
      },
    ],
  },
  {
    id: 'ghl-product-updates-via-api',
    title: 'GoHighLevel Product Pricing Sync via API',
    image: '/projects/ghl-product-updates/banner.jpg',
    techStack: ['Zapier', 'GoHighLevel API', 'Google Sheets', 'REST API', 'Webhooks'],
    banner: '/projects/ghl-product-updates/banner.jpg',
    description:
      "Automation connecting a client's Google Sheets pricing tool directly to their GoHighLevel product catalog, so updating a price in the spreadsheet automatically updates the live product price in GHL — no manual double entry.",
    steps: [
      {
        anim: { variant: 'linear', nodes: ['clicking', 'sheets'] },
        title: 'Price Edited in Google Sheets',
        description:
          'The client updates a product price directly in the designated pricing sheet — the single point of entry for the whole workflow.',
      },
      {
        anim: { variant: 'branch', nodes: ['sheets', 'qb', 'record',] },
        title: 'Price Formatted for the API',
        description:
          'Zapier pulls the updated value and maps it to the corresponding product ID and price field expected by the GoHighLevel API.',
      },
      {
        anim: { variant: 'linear', nodes: ['sheets', 'system'] },
        title: 'Product Price Updated in GHL',
        description:
          "GoHighLevel processes the request, updates the live product and the new price is reflected in GoHighLevel within 2-3 minutes of the original spreadsheet edit, completing the loop. — no manual entry required.",
      }
    ],
    results: [
      {
        title: 'No More Manual Double Entry',
        description: 'Price updates now flow from the spreadsheet straight into the live product catalog instead of being re-typed into GHL by hand.',
      },
      {
        title: '2-3 Minute Sync Time',
        description: 'Verified end-to-end test showed spreadsheet edits reflected in GoHighLevel within minutes.',
      },
    ],
  },
  {
    id: 'slab-quote-calculator',
    title: 'Multi-Branch Slab Quote Calculator',
    image: '/projects/slab-quote-calculator/banner.jpg',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'jsPDF'],
    banner: '/projects/slab-quote-calculator/banner.jpg',
    description:
      'A quoting tool for a stone and slab supplier with multiple regional branches, each carrying its own material inventory and pricing. Staff select a branch, add slab dimensions and materials, and get an instant, itemized customer quote as a downloadable PDF.',
    steps: [
      {
        anim: { variant: 'branch', nodes: ['clicking', 'store', 'store', 'store', 'store', 'store'] },
        title: 'Select Branch',
        description:
          'Staff pick the nearest branch (North, South, East, West, or Central), which loads that branch\'s specific material inventory and price list — each branch prices materials differently based on local supply.',
      },
      {
        anim: { variant: 'linear', nodes: ['pencil', 'tools', 'pencil2'] },
        title: 'Add Slabs',
        description:
          'For each slab needed, staff enter length, width, and quantity, then choose a material from that branch\'s inventory, grouped by stone category.',
      },
      {
        anim: { variant: 'linear', nodes: ['pencil', 'building', 'crane'] },
        title: 'Calculate Delivery & Hauling',
        description:
          'The app applies a tiered per-kilometer delivery rate based on distance to the branch, plus a per-floor hauling surcharge based on slab count and building floor number.',
      },
      {
        anim: { variant: 'merge', nodes: ['pencil', 'tools', 'clip'] },
        title: 'Live Order Summary',
        description:
          'A running cost table totals material costs per slab, the delivery fee, and the hauling fee into a grand total that updates instantly as details change.',
      },
      {
        anim: { variant: 'linear', nodes: ['clicking', 'clip'] },
        title: 'Export Quote as PDF',
        description:
          'One click generates a branded, itemized PDF quote — branch, date, line items, and grand total — ready to send straight to the customer.',
      },
    ],
    results: [
      {
        title: 'Instant, Consistent Quotes',
        description: 'Replaced manual price lookups and math with a quote generated in seconds, the same way every time.',
      },
      {
        title: 'Professional, Ready-to-Send Deliverables',
        description: 'Every quote leaves the tool as a polished PDF instead of a handwritten or ad hoc estimate.',
      },
    ],
  },
  {
    id: 'shopify-storefront-builds',
    title: 'Shopify Storefront Builds',
    type: 'gallery',
    image: '/projects/shopify-storefront-builds/banner.webp',
    banner: '/projects/shopify-storefront-builds/banner.webp',
    techStack: ['Shopify', 'Liquid', 'Custom Theming'],
    description:
      'A selection of Shopify storefronts designed and built for clients — custom theming, product page layouts, and storefront structure. Client branding has been kept, sensitive business details have not.',
    images: [
      '/projects/shopify-storefront-builds/01.png',
      '/projects/shopify-storefront-builds/02.png',
    ],
  },
];