'use strict';
// Which findings stand on the front page and at the top of each subject. The one place to change them: a list of slugs a subject, the first that is
// on the site is taken (front: one; top: three). A slug that is not on the site is passed over, so a new page may stand here before it is out.
const frontPicks={
  front:{elections:['ai-committee-money-by-race'],lobbying:['ai-lobbyists-former-posts'],congress:['what-chatbots-told-congress','member-ai-trades'],states:['home-power-prices-and-data-centers','local-votes-on-data-centers'],
    government:['court-opinions-on-invented-citations','high-impact-ai-tools'],chips:['approved-not-shipped'],companies:['openai-nonprofit-return','what-ai-companies-say-they-trained-on'],safety:['testing-group-grants']},
  top:{elections:['what-the-ai-super-pacs-have-left','ai-company-employees-giving-since-2016','ai-committees-counted-once','ai-committees-and-the-new-congress'],lobbying:['ai-lobbying-growth','ai-lobbyists-former-posts','lobbied-ai-bills'],
    congress:['member-ai-trades','ai-bills-since-2013','letters-to-ai-companies'],states:['state-ai-laws','who-the-texas-data-centers-are-for','power-plants-ordered-to-stay-open','local-votes-on-data-centers','data-center-tax-breaks'],
    government:['government-ai-that-matches-faces','who-sells-ai-to-the-government','high-impact-ai-tools','watchdog-reports-on-ai'],chips:['the-ai-chip-tariff','approved-not-shipped','entity-list-by-year','where-us-computer-imports-come-from'],
    companies:['copyright-suits-against-ai-companies','sec-letters-to-ai-companies','how-many-us-firms-use-ai','big-tech-building-spending','driverless-car-crash-reports'],safety:['ai-grants-by-year','testing-group-grants','first-money']},
  // the block on the front page (four) and the top of Anthropic's own page (three)
  anthropic:['members-reached','ai-lobbying-growth','ai-committees-by-source','claude-sabotage-documents'],
  ask:['state-ai-that-decides-about-people','home-power-prices-and-data-centers','how-many-us-firms-use-ai','ai-reports-congress-ordered','campaigns-buy-ai','state-attorneys-general-on-ai','letters-to-ai-companies','how-many-ai-bills','ai-committees-and-the-new-congress','ai-lobbying-growth']
};
