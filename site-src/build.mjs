// Builds every page of the website. Edit the text here, then run: node site-src/build.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const SITE = 'https://www.resonantmediasolutions.com';
const year = new Date().getFullYear();

const logo = `<svg width="212" height="42" viewBox="0 0 212 42" fill="none" role="img" aria-label="Resonant Finance Operations"><text x="0" y="22" font-family="'Plus Jakarta Sans',sans-serif" font-size="22" font-weight="700" fill="#fff">Resonant</text><path d="M0 30L40 30L44 24L49 33L54 19L59 30L165 30" stroke="#C9A96E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="169" cy="30" r="2.5" fill="#C9A96E"/><text x="0" y="41" font-family="'Plus Jakarta Sans',sans-serif" font-size="7" font-weight="600" fill="#C9A96E" letter-spacing="2.1">FINANCE OPERATIONS</text></svg>`;

const sub = [['services', 'All services'], ['virtual-cfo', 'Virtual CFO'], ['dedicated-accountants', 'Dedicated accountants'], ['accounting-firms', 'For accounting firms']];
const main = [['offshore-accounting', 'Why India'], ['process', 'How it works'], ['case-studies', 'Case studies'], ['about', 'About']];
const link = (cur, cls = '') => ([p, t]) => `<a href="${p}.html"${cls ? ` class="${cls}"` : ''}${p === cur ? ' aria-current="page"' : ''}>${t}</a>`;

const cta = (h = 'Tell us what your finance team is stuck on.', p = 'Book a free 30-minute call. We will ask about your books, your software and your deadlines, then tell you plainly whether we can help.') =>
  `<div class="cta"><div class="wrap"><div><h2>${h}</h2><p>${p}</p></div><a class="btn dark" href="contact.html">Book a free call</a></div></div>`;

const faq = items => items.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n');
const phero = (h1, lead, btn = true) => `<div class="phero"><div class="wrap"><h1>${h1}</h1><p class="lead">${lead}</p>${btn ? '<div class="btns"><a class="btn" href="contact.html">Book a free call</a></div>' : ''}</div></div>`;

const closeTable = `<table class="ledger">
<thead><tr><th scope="col">When</th><th scope="col">What happens</th><th scope="col">What you receive</th></tr></thead>
<tbody>
<tr><th scope="row">Last working day</th><td>Accruals and provisions are posted before the month ends.</td><td>A short list of anything we still need from you</td></tr>
<tr><th scope="row">Working day 1–2</th><td>Accounts are reconciled and the month is closed.</td><td>A flash report with the headline numbers</td></tr>
<tr><th scope="row">Working day 5–6</th><td>The full pack is prepared, reviewed and signed off.</td><td>P&amp;L, balance sheet, cash flow and commentary</td></tr>
</tbody></table>`;

const tz = (zone, city, label, left, us = '') => `<div class="tz${us}" data-tz="${zone}"><div><b>${city}</b><time></time></div><div class="track"><div class="bar" style="left:${left}%;width:37.5%">${label}</div><span class="now" hidden></span></div></div>`;
const clock = `<div class="clock">
<div class="clock-h"><h2>Our working day and yours</h2></div>
${tz('Asia/Kolkata', 'Gurugram, India', 'Our team', 12.5, ' us')}
${tz('Europe/London', 'London', 'UK day', 35.42)}
${tz('America/New_York', 'New York, Toronto', 'Eastern day', 56.25)}
<p class="small">Each bar is a 9:00 to 18:00 day in that city. UK clients share their morning with us. In New York and Toronto, what you send by evening is worked on overnight.</p>
</div>`;

const pages = {};

pages.index = {
  title: 'Offshore Accounting & Bookkeeping from India | Resonant Finance Operations',
  desc: 'An offshore finance team in Gurugram, India. Bookkeeping, AP and AR, month-end close, management reporting, payroll and virtual CFO for businesses and accounting firms in the UK, US and Canada.',
  body: `<div class="hero"><div class="wrap">
<div class="hero-top"><h1>Your finance team, <em>based in India.</em></h1>
<div><p class="lead">We run bookkeeping, payables, receivables, month-end close and reporting for businesses and accounting firms in the UK, US, Canada and beyond. One team in Gurugram, led by a Chartered Accountant.</p>
<div class="btns"><a class="btn" href="contact.html">Book a free call</a><a class="btn ghost" href="services.html">See our services</a></div></div></div>
${clock}
</div></div>

<section class="band"><div class="wrap">
<div class="head"><h2>Everything between a receipt and a board report</h2><p class="lead">Hand over one process or the whole finance function. Either way the work is documented, reviewed and delivered to dates you agree.</p></div>
<div class="grid2">
<div class="cell"><h3>Bookkeeping, payables and receivables</h3><p>Daily transactions, supplier bills, customer invoices, collections follow-up and reconciliations, kept current through the month.</p><a class="text-link" href="services.html#books">Day-to-day accounting</a></div>
<div class="cell"><h3>Month-end close and reporting</h3><p>Accruals, balance sheet reconciliations, consolidation and a management pack your leadership can act on.</p><a class="text-link" href="services.html#close">Close and reporting</a></div>
<div class="cell"><h3>Payroll, tax and audit support</h3><p>Payroll processing, VAT and GST return preparation, and working papers that are ready when your auditor asks.</p><a class="text-link" href="services.html#compliance">Compliance support</a></div>
<div class="cell"><h3>Virtual CFO</h3><p>Cash forecasting, budgets and a senior finance voice in your monthly decisions, without a full-time hire.</p><a class="text-link" href="virtual-cfo.html">Virtual CFO service</a></div>
</div><p style="margin-top:28px"><a class="text-link" href="services.html">See all services, with what you receive and how often</a></p></div></section>

<section class="paper"><div class="wrap">
<div class="head"><h2>You know the date your numbers <em>will arrive</em></h2><p class="lead">This is the month-end timetable we work to. We confirm the exact days with you before we start, then we are measured against them.</p></div>
${closeTable}
</div></section>

<section><div class="wrap split">
<div><h2>Who hands us their books</h2></div>
<ul class="rows">
<li><h3>Growing businesses</h3><p>The founder or office manager has been keeping the books, and the numbers now arrive late or raise more questions than they answer.</p></li>
<li><h3>Groups with several entities</h3><p>You need the same process, the same close date and clean intercompany balances across every company in the group.</p></li>
<li><h3>Accounting and CPA firms</h3><p>You have more client work than staff. We work behind your brand, in your systems, to your review standards. <a class="text-link" href="accounting-firms.html">How we work with firms</a></p></li>
<li><h3>Companies after an acquisition</h3><p>New owners want accrual accounts, faster reporting and an audit trail, and the existing setup was never built for that.</p></li>
</ul></div></section>

<section class="band"><div class="wrap">
<div class="head"><h2>Work we have done</h2></div>
<div class="grid3">
<div class="cell"><p class="fig">~40%</p><h3 style="margin-top:18px">UK consumer goods company</h3><p>Fewer manual journal entries after we advised on a redesign of its month-end journals in Xero.</p><a class="text-link" href="case-studies.html#fmcg">Read the case</a></div>
<div class="cell"><p class="fig">~250</p><h3 style="margin-top:18px">UK construction business</h3><p>Transactions processed each month through AutoEntry and Xero, across several project sites.</p><a class="text-link" href="case-studies.html#construction">Read the case</a></div>
<div class="cell"><p class="fig">US + EMEA</p><h3 style="margin-top:18px">Printing materials manufacturer</h3><p>Payables, receivables and record-to-report for a US parent and its subsidiaries, in Oracle EBS.</p><a class="text-link" href="case-studies.html#manufacturing">Read the case</a></div>
</div></div></section>

<section><div class="wrap split">
<div><h2>We work in your software</h2><p style="margin-top:18px">No forced migration. We have delivered client work in these systems, and you keep ownership of every login and every record.</p></div>
<div class="tools"><span>Xero</span><span>Zoho Books</span><span>AutoEntry</span><span>Oracle EBS</span><span>SAP</span><span>BlackLine</span><span>OneStream</span></div>
</div></section>

<section class="band"><div class="wrap split">
<div><h2>Questions people ask before they outsource</h2></div>
<div>${faq([
    ['Where is your team based?', 'In Gurugram, India. We do not have offices in the UK, US or Canada, and we tell every client that up front. Meetings are held by video at times that suit your working day.'],
    ['Who checks the work?', 'Every deliverable is prepared by one person and reviewed by another before it reaches you. Samanyu Malik, a Chartered Accountant who spent five years at Deloitte, leads our accounting work.'],
    ['How do you charge?', 'A fixed monthly fee for regular work, based on your transaction volume, number of entities and reporting needs. Setup, clean-up and advisory work is quoted separately, in writing, before it starts.'],
    ['Can we start small?', 'Yes. Some clients begin with setup or a single process such as payables, then hand over more once they have seen how we work.'],
    ['Do you sign off audits or tax returns?', 'No. Statutory audit opinions and local filings that need a licensed signatory stay with your local accountant. We prepare the records and working papers they need.']])}</div>
</div></section>
${cta()}`
};

const services = [
  ['books', 'Day-to-day accounting', 'The daily work that keeps your records accurate and your suppliers paid.', [
    ['Bookkeeping', 'Transaction coding, general ledger upkeep and journal entries, processed through the month rather than in a rush at the end.', 'Books kept current in your software', 'Every other working day'],
    ['Accounts payable', 'Bill capture, matching, supplier queries, vendor reconciliations and payment runs prepared for your approval.', 'Bills entered and a payment run ready to approve', 'Weekly, or to your payment dates'],
    ['Accounts receivable', 'Customer invoicing, cash allocation, aged debt reports and polite, persistent collections follow-up.', 'Invoices sent and an aged debt report', 'Weekly'],
    ['Reconciliations', 'Bank, credit card, supplier and balance sheet accounts, with differences explained rather than carried forward.', 'Reconciled accounts with a list of open items', 'Suppliers every two weeks, the rest monthly']]],
  ['close', 'Close and reporting', 'A dependable month-end, and reports that say what changed and why.', [
    ['Month-end close', 'Accruals, prepayments, fixed assets and a documented checklist with a second-person review.', 'A closed month and a flash report', 'Monthly'],
    ['Management accounts', 'Profit and loss, balance sheet, cash flow, variance analysis and written commentary.', 'P&amp;L, balance sheet, cash flow and commentary', 'Monthly'],
    ['Multi-entity accounting', 'Intercompany matching, multiple currencies and consolidated group reporting.', 'Entity accounts and one consolidated view', 'Monthly'],
    ['Board and investor packs', 'Monthly or quarterly packs in your format, with the supporting schedules behind them.', 'A finished pack in your format', 'Monthly or quarterly']]],
  ['compliance', 'Payroll, tax and audit support', 'Clean records and prepared figures, ready for your local adviser to review and file.', [
    ['Payroll processing', 'Pay calculations, payslips, payroll journals and reconciliations to the ledger.', 'A payroll file to approve, payslips and journals', 'Each pay period'],
    ['VAT and GST preparation', 'Return workings, input credit checks and reconciliations to your books.', 'A reconciled return working for your adviser to file', 'Each return period'],
    ['Audit support', 'Audit schedules, working papers and answers to auditor queries. We do not issue audit opinions.', 'A complete audit file and answered queries', 'Yearly, with records kept ready all year']]],
  ['setup', 'Setup, clean-up and change', 'One-off projects that get your accounts onto solid ground.', [
    ['New accounting setup', 'Chart of accounts designed around how your business earns and spends, plus software configuration.', 'A configured system and a written guide to using it', 'One-off project'],
    ['Catch-up and clean-up', 'Backlogs cleared, old balances investigated and opening figures you can trust.', 'Reconciled books up to an agreed date', 'One-off project'],
    ['Cash to accrual conversion', 'For businesses whose lenders, investors or new owners need accrual accounts.', 'Accrual accounts with the adjustments explained', 'One-off project'],
    ['Process improvement', 'We map your record-to-report process, remove manual journals and document what is left.', 'A documented process with fewer manual steps', 'One-off project']]]
];
pages.services = {
  title: 'Accounting & Finance Services | Resonant Finance Operations',
  desc: 'Outsourced bookkeeping, accounts payable and receivable, month-end close, management accounts, payroll, VAT and GST preparation, audit support and accounting setup from India.',
  body: `${phero('Finance services, start to finish', 'Accounting is all we do. Choose the parts you need now and add more when you are ready.')}
<section style="padding-bottom:40px"><div class="wrap"><h2>Every service at a glance</h2><div class="glance">${services.map(([id, h, , items]) => `<div><h3><a href="#${id}">${h}</a></h3><ul>${items.map(i => `<li>${i[0]}</li>`).join('')}</ul></div>`).join('')}<div><h3><a href="virtual-cfo.html">Virtual CFO</a></h3><ul><li>Cash flow forecasting</li><li>Budgets and variance</li><li>Margin analysis</li><li>Monthly decision meeting</li></ul></div><div><h3><a href="dedicated-accountants.html">Dedicated accountants</a></h3><ul><li>Bookkeeper</li><li>AP or AR specialist</li><li>General ledger accountant</li><li>Management accountant</li></ul></div></div></div></section>
<section style="padding-top:40px"><div class="wrap">
${services.map(([id, h, p, items]) => `<div class="svc" id="${id}"><div><h2>${h}</h2><p>${p}</p></div><dl>${items.map(([t, d, g, w]) => `<div><dt>${t}</dt><dd>${d}<span class="get"><span><b>You receive</b> ${g}</span><span><b>How often</b> ${w}</span></span></dd></div>`).join('')}</dl></div>`).join('\n')}
</div></section>
<section class="band"><div class="wrap">
<div class="head"><h2>Three ways to work with us</h2></div>
<div class="grid3">
<div class="cell"><h3>Managed finance function</h3><p>We own the process and the deadlines for a fixed monthly fee. Suits businesses that want the work taken off their hands.</p><a class="text-link" href="process.html">How it works</a></div>
<div class="cell"><h3>Dedicated accountants</h3><p>Named accountants work only for you, under your direction, with our review and cover behind them.</p><a class="text-link" href="dedicated-accountants.html">Dedicated accountants</a></div>
<div class="cell"><h3>Virtual CFO</h3><p>Senior finance advice on cash, budgets and decisions, on top of accounts that are already reliable.</p><a class="text-link" href="virtual-cfo.html">Virtual CFO</a></div>
</div></div></section>
<section><div class="wrap split"><div><h2>About scope and fees</h2></div><div>${faq([
    ['Can I take just one service?', 'Yes. Many scopes start with one process, such as payables or a clean-up. Each service can be added or removed as your needs change.'],
    ['What decides the fee?', 'The number of transactions, bank accounts, employees and entities, and how detailed your reports are. You receive the fee in writing before any work starts.'],
    ['Which services need a local professional?', 'Statutory audit opinions, formal tax or legal opinions, and filings that need a locally licensed signatory. We prepare the figures and work with your adviser.'],
    ['Will you use our software?', 'Yes. We work inside your existing system. If you do not have one, we can help you choose and set one up.']])}</div></div></section>
${cta('Not sure which services you need?', 'Describe what is going wrong today. We will suggest the smallest scope that fixes it.')}`
};

pages['virtual-cfo'] = {
  title: 'Virtual CFO Services from India | Resonant Finance Operations',
  desc: 'Cash flow forecasting, budgeting, board reporting and finance advice for growing businesses that are not ready for a full-time CFO.',
  body: `${phero('A CFO’s view, <em>without the full-time hire</em>', 'Good bookkeeping tells you what happened. A virtual CFO helps you decide what to do next: what you can afford, when cash gets tight and which parts of the business make money.')}
<section><div class="wrap split">
<div><h2>What you can expect each month</h2></div>
<ul class="rows">
<li><h3>A cash forecast</h3><p>Expected receipts and payments week by week, updated with actuals, so a shortfall is seen early enough to act on.</p></li>
<li><h3>Budget against actual</h3><p>Where you are ahead, where you are behind, and which differences matter.</p></li>
<li><h3>Margin by product, job or customer</h3><p>The profitability detail that a standard P&amp;L hides.</p></li>
<li><h3>A decision meeting</h3><p>A call with your leadership to go through the numbers, agree actions and follow up on last month’s.</p></li>
<li><h3>Board and lender material</h3><p>Packs, forecasts and answers prepared for the people who fund or govern the business.</p></li>
</ul></div></section>
<section class="band"><div class="wrap split even">
<div><h2>It is a good time when</h2><ul class="ticks" style="margin-top:24px"><li>Revenue is growing but the bank balance is not</li><li>You are raising money, borrowing or preparing for a sale</li><li>You are pricing jobs or hiring on instinct</li><li>Investors or new owners have started asking harder questions</li></ul></div>
<div><h2>Get the books right first</h2><p class="lead" style="margin-top:24px">Advice built on late or unreconciled accounts is guesswork. If your records need work, we start there and add the CFO layer once the monthly numbers can be trusted.</p></div>
</div></section>
${cta('Bring us the decision you are weighing up.', 'In a free 30-minute call we will talk through the numbers you would need to make it with confidence.')}`
};

pages['dedicated-accountants'] = {
  title: 'Hire Dedicated Offshore Accountants in India | Resonant Finance Operations',
  desc: 'Add named bookkeepers and accountants in India to your finance team. They work in your systems, with review, cover and management provided by Resonant.',
  body: `${phero('Accountants in India, <em>working as your team</em>', 'Add a bookkeeper, an AP or AR specialist or a management accountant who works only for you. You direct the work. We handle hiring, supervision, review and cover.')}
<section><div class="wrap split">
<div><h2>People you can add</h2></div>
<ul class="rows">
<li><h3>Bookkeeper</h3><p>Daily transactions, bank feeds, coding and reconciliations.</p></li>
<li><h3>AP or AR specialist</h3><p>Supplier bills and payment runs, or invoicing, cash allocation and collections.</p></li>
<li><h3>General ledger accountant</h3><p>Journals, accruals, balance sheet reconciliations and the month-end close.</p></li>
<li><h3>Management accountant</h3><p>Monthly packs, variance analysis, budgets and reporting for several entities.</p></li>
</ul></div></section>
<section class="band"><div class="wrap split even">
<div><h2>What you get beyond a freelancer</h2><ul class="ticks" style="margin-top:24px"><li><strong>Review.</strong> A senior accountant checks the work.</li><li><strong>Cover.</strong> Procedures are written down, so holidays and sickness do not stop your close.</li><li><strong>One contact.</strong> You raise an issue once, with a person who owns it.</li><li><strong>Room to grow.</strong> Add people as your volume rises, and scale back when it falls.</li></ul></div>
<div><h2>What you do not take on</h2><p class="lead" style="margin-top:24px">You avoid recruitment, Indian employment, equipment and office costs. The accountant works with our team in Gurugram, and you pay one agreed monthly fee.</p></div>
</div></section>
${cta('Tell us the role you need to fill.', 'Share the tasks, the software and the hours of overlap you want. We will tell you who would fit and what it would cost.')}`
};

pages['accounting-firms'] = {
  title: 'Outsourced Accounting for CPA & Accounting Firms | Resonant Finance Operations',
  desc: 'White-label bookkeeping, month-end and year-end preparation for accounting and CPA firms in the UK, US and Canada, delivered by a team in India.',
  body: `${phero('Extra capacity for your firm, <em>behind your brand</em>', 'Take on more clients without stretching your staff. We prepare the work in your systems and your templates. You review it, sign it and keep the client relationship.')}
<section><div class="wrap split">
<div><h2>Work firms pass to us</h2></div>
<ul class="rows">
<li><h3>Client bookkeeping</h3><p>Monthly or weekly processing and reconciliations across your client list.</p></li>
<li><h3>Month-end and management accounts</h3><p>Close, reports and draft commentary ready for your review.</p></li>
<li><h3>Year-end preparation</h3><p>Lead schedules, working papers and a clean trial balance.</p></li>
<li><h3>Backlog and clean-up</h3><p>New clients who arrive with months of missing or muddled records.</p></li>
<li><h3>Payroll and VAT workings</h3><p>Figures prepared and reconciled, with filing left to you.</p></li>
</ul></div></section>
<section class="band"><div class="wrap">
<div class="head"><h2>How we protect your client relationships</h2></div>
<div class="grid3">
<div class="cell"><h3>We stay in the background</h3><p>We speak to your clients only if you ask us to, and we work under a confidentiality agreement.</p></div>
<div class="cell"><h3>Your standards apply</h3><p>We follow your chart of accounts, file structure and review points, and write them down so every file looks the same.</p></div>
<div class="cell"><h3>You keep the sign-off</h3><p>Professional judgement, filings and client advice remain with your firm.</p></div>
</div></div></section>
<section><div class="wrap split even"><div><h2>Start with one client file</h2></div><div><p class="lead">Choose a file that is typical of your work. We agree the brief, the deadline and the fee, then complete it. You will have seen our accuracy, our questions and our turnaround before you send a second.</p></div></div></section>
${cta('How many client files are waiting?', 'Tell us the volume, software and deadlines. We will suggest a first file to start with.')}`
};

pages['offshore-accounting'] = {
  title: 'Why Offshore Accounting from India Works | Resonant Finance Operations',
  desc: 'How Resonant delivers accounting from Gurugram, India to clients in the UK, US and Canada: time zones, qualifications, quality review and data security.',
  body: `${phero('Based in Gurugram. <em>Working worldwide.</em>', 'We are an Indian company with an Indian team, and we serve clients abroad from here. This page explains how that works, what stays with you and how your data is protected.')}
<section><div class="wrap">${clock.replace('class="clock"', 'class="clock" style="margin-top:0"')}</div></section>
<section class="band"><div class="wrap split">
<div><h2>Why clients choose India</h2></div>
<ul class="rows">
<li><h3>Qualified people</h3><p>India trains a large number of accountants each year, many with experience of UK and US clients. Our accounting lead is a Chartered Accountant with five years at Deloitte.</p></li>
<li><h3>Lower cost</h3><p>Salaries and overheads are lower than in London, New York or Toronto. You pay for skilled time without paying for a local office around it.</p></li>
<li><h3>Useful hours</h3><p>UK teams can speak to us during their morning. North American teams hand work over in the evening and pick it up the next day.</p></li>
<li><h3>Work in English</h3><p>Calls, emails, reports and documented procedures are all in English.</p></li>
</ul></div></section>
<section><div class="wrap split">
<div><h2>How your data is protected</h2><p style="margin-top:18px">We agree these points with you in writing before anyone on our team opens your books.</p></div>
<ul class="ticks">
<li><strong>Confidentiality first.</strong> We sign an NDA, and our team members are bound by one too.</li>
<li><strong>Data processing terms.</strong> Where UK or EU data protection law applies, we put a data processing agreement and the right transfer terms in place.</li>
<li><strong>Access by role.</strong> Each person sees only the systems and records their work requires.</li>
<li><strong>Your accounts, your control.</strong> You create our logins and can remove them at any time.</li>
<li><strong>You release payments.</strong> We prepare payment runs. Approval stays with you.</li>
</ul></div></section>
<section class="band"><div class="wrap split even">
<div><h2>What we do from India</h2><ul class="ticks" style="margin-top:24px"><li>Bookkeeping, payables and receivables</li><li>Month-end close and management reporting</li><li>Payroll processing and return preparation</li><li>Audit schedules and working papers</li><li>Forecasting and virtual CFO support</li></ul></div>
<div><h2>What stays local</h2><ul class="ticks" style="margin-top:24px"><li>Statutory audit opinions</li><li>Filings that need a locally licensed signatory</li><li>Legal and formal tax opinions</li><li>Bank payment approvals</li></ul><p style="margin-top:18px">We work alongside your local accountant, auditor or tax adviser and give them what they need.</p></div>
</div></section>
${cta('Meet the people who would do the work.', 'Join a video call with our team in Gurugram and ask us anything about how this would run.')}`
};

pages.process = {
  title: 'How It Works: Onboarding & Month-End | Resonant Finance Operations',
  desc: 'How Resonant takes over your accounting: first call, written scope, secure handover, a first close alongside you, then a fixed monthly timetable.',
  body: `${phero('A careful handover, <em>then a steady rhythm</em>', 'Changing who runs your books should not put a deadline at risk. We take over in stages and keep you in control at each one.')}
<section><div class="wrap split">
<div><h2>From first call to first close</h2></div>
<ul class="rows">
<li><h3>1. Free call</h3><p>Thirty minutes on your business, software, volumes and deadlines. If we are not a good fit, we say so.</p></li>
<li><h3>2. Written scope and fee</h3><p>You receive a proposal that lists what we will do, when you will receive it, who does it and what it costs.</p></li>
<li><h3>3. Agreements and access</h3><p>Confidentiality and data terms are signed first. Then you grant our team the access it needs, and no more.</p></li>
<li><h3>4. Learning your books</h3><p>We review your chart of accounts, open balances and current process, then write down how each task is done.</p></li>
<li><h3>5. First close together</h3><p>We run the first month-end closely with you or your current bookkeeper, so nothing is lost in the change.</p></li>
</ul></div></section>
<section class="paper"><div class="wrap">
<div class="head"><h2>Then, <em>every month</em></h2><p class="lead">Transactions are processed and suppliers reconciled during the month, so the close starts with most of the work done.</p></div>
${closeTable}
<p class="small" style="margin-top:22px">These are our standard targets. Your own dates depend on volume and entities, and are set out in your scope.</p>
</div></section>
<section><div class="wrap">
<div class="head"><h2>Nothing reaches you unchecked</h2></div>
<div class="grid3">
<div class="cell"><h3>Prepared</h3><p>Your accountant completes the work against a written checklist.</p></div>
<div class="cell"><h3>Reviewed</h3><p>A second person checks completeness, reconciliations and unusual movements.</p></div>
<div class="cell"><h3>Explained</h3><p>You receive the figures with notes on what changed and any question still open.</p></div>
</div></div></section>
<section class="band"><div class="wrap split">
<div><h2>About the practical side</h2></div>
<div>${faq([
    ['What do you need from us?', 'Access to your accounting software, bank feeds or statements, bills and receipts, and one person who can answer questions. We keep queries in a single list so they are quick to clear.'],
    ['What if our books are behind?', 'We quote a clean-up first. Once the backlog is cleared and opening balances agree, the monthly service begins.'],
    ['Can you work with our current bookkeeper?', 'Yes. We can share the work during a transition, take on selected tasks permanently, or cover the role when someone leaves.'],
    ['What happens if we decide to stop?', 'Your software, data and procedures belong to you. We hand over open items and you remove our access.']])}</div>
</div></section>
${cta()}`
};

const cases = [
  ['construction', 'Keeping a multi-site construction business up to date', ['Construction and project services', 'United Kingdom', 'Full-cycle bookkeeping', 'Xero, AutoEntry'],
    'The company runs several project sites and needed consistent bookkeeping, timely reconciliations and month-end reports it could use for project decisions.',
    'We process invoices, bills and receipts through AutoEntry into Xero, about 250 transactions a month. We also reconcile bank and vendor accounts, manage payables and receivables, and prepare the month-end reports.',
    'The books stay current, accounts are reconciled every month and managers can see their position in Xero.'],
  ['manufacturing', 'One process for a US manufacturer and its EMEA subsidiaries', ['Printing materials manufacturing', 'United States, with EMEA subsidiaries', 'Payables, receivables and record-to-report', 'Oracle EBS, BlackLine, OneStream'],
    'A US parent and its overseas subsidiaries needed end-to-end bookkeeping that worked the same way in every entity.',
    'We handle accounts payable, accounts receivable and record-to-report in Oracle EBS, with account reconciliations in BlackLine and group reporting through OneStream.',
    'The group has one consistent process across entities, supported reconciliations and a clear trail from transaction to group report.'],
  ['fmcg', 'Cutting manual journals by about 40%', ['Consumer goods (FMCG)', 'United Kingdom', 'Record-to-report advisory', 'Xero'],
    'Month-end depended on a large number of manual journal entries, which took time and increased the risk of error.',
    'We reviewed the recurring journals, identified what could be standardised, automated or removed, and advised the team on a simpler record-to-report process.',
    'Around 40% of manual journal entries were eliminated, which freed the finance team for other work.'],
  ['insurance', 'Setting up an accounting function in India', ['Insurance', 'United States', 'Accounting setup and initial run in India', 'SAP'],
    'All accounting was done in the US. The client wanted its own accounting function in India, set up and running.',
    'We documented the existing process, defined roles, supported the move of knowledge from the US team and ran the function through its first phase.',
    'The client gained a working India accounting function with written procedures and clear responsibilities.'],
  ['retail', 'Running the full accounts for a clothing retailer', ['Retail textiles and apparel', 'India', 'End-to-end accounting', 'Zoho Books'],
    'The client wanted to outsource its complete accounting function: payables, receivables and record-to-report.',
    'We process vendor bills and customer receipts, reconcile accounts and close the month in Zoho Books.',
    'The owners have current books and regular reports without building an in-house accounting team.']
];
pages['case-studies'] = {
  title: 'Accounting Case Studies | Resonant Finance Operations',
  desc: 'Offshore accounting case studies in construction, manufacturing, consumer goods, insurance and retail, using Xero, Oracle EBS, SAP and Zoho Books.',
  body: `${phero('Five finance teams we have <em>worked with</em>', 'Client names are withheld for confidentiality. The industries, systems and scope are described as delivered.', false)}
<section><div class="wrap">
${cases.map(([id, h, f, need, did, res]) => `<article class="case" id="${id}"><h2>${h}</h2><div class="case-g"><dl class="facts">${['Industry', 'Location', 'Scope', 'Systems'].map((k, i) => `<div><dt>${k}</dt><dd>${f[i]}</dd></div>`).join('')}</dl><div><h3 style="margin-top:0">What they needed</h3><p>${need}</p><h3>What we did</h3><p>${did}</p><h3>The result</h3><p>${res}</p></div></div></article>`).join('\n')}
</div></section>
${cta('Does one of these sound like you?', 'Tell us which, and we will explain how the same approach would work for your business.')}`
};

pages.about = {
  title: 'About Us: Finance Team in Gurugram, India | Resonant Finance Operations',
  desc: 'Resonant Finance Operations is an accounting and finance team in Gurugram, India, serving businesses and accounting firms in the UK, US, Canada and beyond.',
  body: `${phero('An Indian finance team with <em>clients abroad</em>', 'Resonant is based in Gurugram, near Delhi. Our team of 10 to 12 handles accounting for companies in other countries, and everything we do is finance work.')}
<section><div class="wrap split">
<div><h2>What we believe</h2></div>
<div class="prose lead"><p>Most owners do not want more accounting. They want to open a report, trust it and get on with running the business.</p><p>That takes ordinary things done well every month: bills entered on time, accounts reconciled, a second pair of eyes and a deadline that holds. We have built our team around those habits.</p><p>We are also open about where we are. You are hiring a team in India, so you should know who they are, how they are supervised and what they will not do.</p></div>
</div></section>
<section class="band"><div class="wrap">
<div class="head"><h2>Who leads the work</h2></div>
<div class="grid2">
<div class="cell"><div class="person"><div class="mono" aria-hidden="true">AS</div><div><h3>Aman Sharma</h3><p class="role">Founder</p><p>Aman founded Resonant and is your first point of contact. Aman agrees the scope, the fee and the way we will work together.</p><p><a class="text-link" href="mailto:aman@resonantmediasolutions.com">Email Aman</a></p></div></div></div>
<div class="cell"><div class="person"><div class="mono" aria-hidden="true">SM</div><div><h3>Samanyu Malik</h3><p class="role">Chartered Accountant</p><p>Samanyu leads our accounting work after five years at Deloitte, and has experience with UK and US clients.</p><p><a class="text-link" href="mailto:samanyu@resonantmediasolutions.com">Email Samanyu</a></p></div></div></div>
</div></div></section>
<section><div class="wrap split">
<div><h2>Where to find us</h2></div>
<div><p class="lead" style="color:#fff">1st Floor, R.K. House, Ward 30, Block B<br>Rajendra Park, Sector 105<br>Gurugram, Haryana 122001, India</p><p style="margin-top:20px">This is our only office. We meet clients abroad by video call.</p></div>
</div></section>
${cta('Talk to us before you decide anything.', 'A free 30-minute call with the people responsible for the work.')}`
};

const opt = a => a.map(x => `<option>${x}</option>`).join('');
pages.contact = {
  title: 'Book a Free Call | Resonant Finance Operations',
  desc: 'Book a free 30-minute call with our finance team in Gurugram, India, or send us details of your accounting needs.',
  body: `${phero('Book a free <em style="white-space:nowrap">30-minute call</em>', 'Tell us a little about your books. We reply within one business day with a suggested time.', false)}
<section><div class="wrap split contact-g">
<div>
<form class="form" id="enquiry">
<div class="f2">
<div class="field"><label for="name">Your name</label><input id="name" name="Name" autocomplete="name" required></div>
<div class="field"><label for="email">Work email</label><input id="email" name="Email" type="email" autocomplete="email" required></div>
<div class="field"><label for="company">Company</label><input id="company" name="Company" autocomplete="organization" required></div>
<div class="field"><label for="country">Country</label><input id="country" name="Country" autocomplete="country-name" required></div>
<div class="field"><label for="type">You are</label><select id="type" name="Enquirer type" required><option value="">Choose one</option>${opt(['A business', 'An accounting or CPA firm', 'An investor or holding company', 'Other'])}</select></div>
<div class="field"><label for="software">Accounting software</label><select id="software" name="Software"><option value="">Choose one</option>${opt(['Xero', 'QuickBooks', 'Zoho Books', 'Sage', 'Oracle or SAP', 'Spreadsheets', 'None yet', 'Other'])}</select></div>
</div>
<fieldset><legend>What do you need help with?</legend><div class="checks">${['Bookkeeping', 'Payables or receivables', 'Month-end and reporting', 'Payroll or tax preparation', 'Clean-up or setup', 'Dedicated accountants', 'Virtual CFO', 'Not sure yet'].map(x => `<label><input type="checkbox" name="Needs" value="${x}">${x}</label>`).join('')}</div></fieldset>
<div class="field"><label for="volume">Transactions a month (roughly)</label><select id="volume" name="Monthly transactions"><option value="">Choose one</option>${opt(['Under 100', '100 to 300', '300 to 1,000', 'Over 1,000', 'Not sure'])}</select></div>
<div class="field"><label for="phone">Phone or WhatsApp (optional)</label><input id="phone" name="Phone" type="tel" autocomplete="tel"></div>
<div class="field"><label for="message">What is the main problem today? (optional)</label><textarea id="message" name="Message"></textarea></div>
<div class="hp" aria-hidden="true"><label>Leave empty<input name="botcheck" tabindex="-1" autocomplete="off"></label></div>
<button class="btn" type="submit">Send enquiry</button>
<p id="form-msg" role="alert"></p>
<p class="small" style="margin-top:18px">We use these details only to reply to your enquiry. See our <a class="text-link" href="privacy.html">privacy notice</a>. Please do not send bank details, passwords or financial records through this form.</p>
</form>
<div class="form" id="form-ok" tabindex="-1" hidden><h2>Enquiry sent</h2><p style="margin-top:16px">Thank you. We will reply by email within one business day to arrange a call.</p></div>
</div>
<div>
<h2 style="font-size:34px">Contact us directly</h2>
<dl class="facts" style="margin-top:20px">
<div><dt>New enquiries: Aman Sharma</dt><dd><a class="text-link" href="mailto:aman@resonantmediasolutions.com" style="overflow-wrap:anywhere">aman@resonantmediasolutions.com</a></dd></div>
<div><dt>Accounting questions: Samanyu Malik</dt><dd><a class="text-link" href="mailto:samanyu@resonantmediasolutions.com" style="overflow-wrap:anywhere">samanyu@resonantmediasolutions.com</a></dd></div>
<div><dt>US phone number</dt><dd><a href="tel:+12026883949">+1 202 688 3949</a></dd></div>
<div><dt>India phone number</dt><dd><a href="tel:+918979399868">+91 8979 399 868</a></dd></div>
<div><dt>Office</dt><dd>1st Floor, R.K. House, Ward 30, Block B, Rajendra Park, Sector 105, Gurugram, Haryana 122001, India</dd></div>
</dl>
<h2 style="font-size:34px;margin-top:48px">What happens next</h2>
<ul class="ticks" style="margin-top:14px"><li>We reply within one business day</li><li>We talk for 30 minutes by video</li><li>If we are a fit, you receive a written scope and fee</li></ul>
</div></div></section>`
};

pages.privacy = {
  title: 'Privacy Notice | Resonant Finance Operations',
  desc: 'What Resonant Finance Operations does with the details you send through this website, and how to contact us about them.',
  body: `${phero('Privacy notice', 'This notice covers this website and the enquiries you send us. Client accounting data is covered by the agreement we sign with each client.', false)}
<section><div class="wrap"><ul class="rows">
<li><h3>Who we are</h3><p>Resonant Media Solutions, Gurugram, Haryana, India, trading as Resonant Finance Operations.</p></li>
<li><h3>What we collect</h3><p>The details you enter in the enquiry form, or send us by email or phone: usually your name, contact details, company and accounting needs. The form also tells us which website referred you and which of our pages you visited first and last.</p></li>
<li><h3>Why we use it</h3><p>To reply to you, arrange a call and prepare a proposal if you ask for one. We do not sell your details.</p></li>
<li><h3>Who handles it</h3><p>Web3Forms delivers the enquiry form to our email, and we keep our list of enquiries in Google Sheets. Vercel hosts this website, and Google Fonts supplies its typefaces, so both receive basic technical data such as your IP address. Our team reads enquiries in India.</p></li>
<li><h3>Your choices</h3><p>You can ask to see, correct or delete the details we hold about you. Email <a class="text-link" href="mailto:aman@resonantmediasolutions.com" style="overflow-wrap:anywhere">aman@resonantmediasolutions.com</a>.</p></li>
</ul></div></section>`
};

pages['404'] = { title: 'Page not found | Resonant Finance Operations', desc: 'This page could not be found.', noindex: true, body: `<div class="phero" style="border:0"><div class="wrap"><h1>That page is not here</h1><p class="lead">It may have moved when we rebuilt the site. These links should help.</p><div class="btns"><a class="btn" href="/">Go to the home page</a><a class="btn ghost" href="/services">See our services</a></div></div></div>` };

const org = JSON.stringify({ '@context': 'https://schema.org', '@type': 'AccountingService', name: 'Resonant Finance Operations', url: SITE, email: 'aman@resonantmediasolutions.com', telephone: '+12026883949', description: pages.index.desc, areaServed: ['GB', 'US', 'CA', 'IN'], address: { '@type': 'PostalAddress', streetAddress: '1st Floor, R.K. House, Ward 30, Block B, Rajendra Park, Sector 105', addressLocality: 'Gurugram', addressRegion: 'Haryana', postalCode: '122001', addressCountry: 'IN' } });

const shell = (slug, p) => {
  const url = SITE + (slug === 'index' ? '/' : '/' + slug), a = slug === '404' ? '/' : '';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title.replace(/&/g, '&amp;')}</title>
<meta name="description" content="${p.desc}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${p.title.replace(/&/g, '&amp;')}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/img/share.png">
<meta name="twitter:card" content="summary_large_image">`}
<meta name="theme-color" content="#000000">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23000'/%3E%3Cpath d='M3 18h7l3-6 4 13 4-19 3 12h5' fill='none' stroke='%23C9A96E' stroke-width='2.4'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${a}css/site.css">
${slug === 'index' ? `<script type="application/ld+json">${org}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav"><div class="nav-in">
<a class="logo" href="${a}index.html">${logo}</a>
<nav class="links" aria-label="Main"><div class="drop"><a href="services.html"${sub.some(s => s[0] === slug) ? ' aria-current="true"' : ''}>Services</a><div class="menu">${sub.map(link(slug)).join('')}</div></div>${main.map(link(slug)).join('')}<a class="btn" href="contact.html">Book a free call</a></nav>
<button class="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="mob"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
</div></header>
<nav class="mob" id="mob" aria-label="Mobile">${link(slug)(['index', 'Home'])}${link(slug)(['services', 'Services'])}${sub.slice(1).map(link(slug, 'sub')).join('')}${main.map(link(slug)).join('')}<a class="btn" href="contact.html">Book a free call</a></nav>
<main id="main">
${p.body}
</main>
<footer><div class="wrap">
<div class="fgrid">
<div>${logo}<p style="margin-top:20px;max-width:34ch">Accounting and finance operations from Gurugram, India, for businesses and accounting firms worldwide.</p></div>
<div><h3>Services</h3><ul>${sub.map(x => `<li>${link('')(x)}</li>`).join('')}</ul></div>
<div><h3>Company</h3><ul>${[...main, ['contact', 'Contact']].map(x => `<li>${link('')(x)}</li>`).join('')}</ul></div>
<div class="contact"><h3>Contact</h3><a href="mailto:aman@resonantmediasolutions.com" style="overflow-wrap:anywhere">aman@resonantmediasolutions.com</a><br><a href="tel:+12026883949">+1 202 688 3949 (US number)</a><br><a href="tel:+918979399868">+91 8979 399 868 (India)</a><br><a href="https://linkedin.com/company/resonantmediasolutions">LinkedIn</a></div>
</div>
<p class="legal">© ${year} Resonant Media Solutions, Gurugram, Haryana, India. Resonant Finance Operations is the accounting and finance service of Resonant Media Solutions. <a class="text-link" href="privacy.html">Privacy notice</a></p>
</div></footer>
<script src="${a}js/site.js" defer></script>
</body>
</html>
`;
};

for (const [slug, p] of Object.entries(pages)) writeFileSync(root + slug + '.html', slug === '404' ? shell(slug, p).replace(/href="([a-z-]+)\.html/g, 'href="/$1').replace(/href="\/index(\.html)?"/g, 'href="/"') : shell(slug, p));
const live = Object.keys(pages).filter(s => s !== '404');
writeFileSync(root + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${live.map(s => `  <url><loc>${SITE}/${s === 'index' ? '' : s}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(root + 'robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('Built', Object.keys(pages).length, 'pages');
