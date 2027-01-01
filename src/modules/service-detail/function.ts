import type { HighlightContent } from "@/elements/HeroHighlights";

/** Design/content for individual services. The markup lives in one template. */
export type ServiceVisual = {
 lead:string;accent:string;background:string;
 highlights:HighlightContent[];eventTypes:string[];
};

const names: Record<string,{lead:string;accent:string;background:string;highlightTitles:string[];eventTypes:string[]}> = {
 "cxo-meetups":{
  lead:"Where leaders connect.",accent:"Conversations that matter.",
  background:"radial-gradient(ellipse at 84% 5%,rgba(237,32,36,.085),transparent 52%),linear-gradient(155deg,#fffdf9 0%,#fff6f2 52%,#fcfaf6 100%)",
  highlightTitles:["Curated Guest Lists","Thoughtful Formats","Private Venues","Seamless Hosting","Meaningful Follow-up"],
  eventTypes:["Executive Roundtables","Private Leadership Dinners","Boardroom Conversations","CXO Networking Breakfasts","Leadership Forums","Investor & Partner Meetings","Closed-Door Discussions"],
 },
 "business-networking":{
  lead:"Bring the right people together.",accent:"Make every introduction count.",
  background:"radial-gradient(ellipse at 8% 90%,rgba(255,185,0,.16),transparent 48%),linear-gradient(135deg,#fffdf9,#fff4ed 65%,#fffafb)",
  highlightTitles:["Audience Curation","Delegate Outreach","Networking Formats","Guest Experience","On-site Hosting"],
  eventTypes:["Industry Networking Evenings","Business Breakfasts","Founder Meet-ups","Partner Networking","Professional Mixers","Member Events","Executive Networking"],
 },
 "business-launch":{
  lead:"Make your next launch",accent:"impossible to overlook.",
  background:"radial-gradient(ellipse at 90% 25%,rgba(237,32,36,.13),transparent 43%),linear-gradient(130deg,#fffdfa,#fff3f1 58%,#fffcf7)",
  highlightTitles:["Launch Strategy","Guest & VIP Outreach","Production & Staging","Press & Partner Support","Show-day Delivery"],
  eventTypes:["Product Reveals","Brand Launches","Business Openings","Market Entry Announcements","Media Briefings","Partner Launches","Corporate Showcases"],
 },
 "international-tours-delegations":{
  lead:"Business without borders.",accent:"Logistics without the stress.",
  background:"radial-gradient(ellipse at 8% 10%,rgba(255,185,0,.12),transparent 43%),linear-gradient(135deg,#fafffc,#fff5eb 58%,#fff9f7)",
  highlightTitles:["Itinerary Planning","International Logistics","Business Meetings","Local Coordination","Delegate Support"],
  eventTypes:["Trade Delegations","Business Site Visits","Executive Roadshows","International Trade Missions","Cross-border Conferences","Hosted Delegations","Market Discovery Tours"],
 },
 "award-shows":{
  lead:"Make recognition",accent:"a moment worth remembering.",
  background:"radial-gradient(ellipse at 85% 0%,rgba(255,185,0,.17),transparent 43%),linear-gradient(140deg,#fffdf8,#fff4ed 60%,#fff9f9)",
  highlightTitles:["Show Concept","Awards Programme","Stage & AV","VIP Hospitality","Ceremony Delivery"],
  eventTypes:["Industry Awards","Corporate Recognition Evenings","Leadership Awards","Gala Ceremonies","Employee Celebrations","Partner Recognition","Annual Awards Nights"],
 },
 "venue-hotel-booking":{
  lead:"The right venue.",accent:"Every detail arranged.",
  background:"radial-gradient(ellipse at 85% 13%,rgba(237,32,36,.10),transparent 45%),linear-gradient(140deg,#fffdf9,#f9f5f0 61%,#fff7f0)",
  highlightTitles:["Brief-led Sourcing","Venue Shortlists","Contract Coordination","Hotel Room Blocks","Booking Support"],
  eventTypes:["Conference Venues","Executive Meeting Rooms","Hotel Accommodation Blocks","Gala Event Spaces","Corporate Off-site Retreats","Workshop Venues","Delegate Accommodation"],
 },
};

const serviceBodies:Record<string,string[]> = {
 "cxo-meetups":["Identify decision-makers and shape a carefully curated guest list around your objectives.","Design focused roundtables and conversations where senior leaders can exchange ideas.","Source private venues with the right hospitality, privacy and professional atmosphere.","Coordinate invitations, RSVPs, hosts and guest arrivals so the meeting runs smoothly.","Help maintain useful introductions and follow-up conversations."],
 "business-networking":["Identify the businesses and people most relevant to the networking objective.","Design introductions, discussion formats and opportunities for meaningful engagement.","Manage tailored invitations, registrations and attendance confirmations.","Coordinate arrivals, hosting and the entire guest experience on the day.","Support post-event connections and useful next steps."],
 "business-launch":["Define the launch message, format and the moments that need attention.","Invite customers, partners, media and VIPs relevant to your announcement.","Align staging, audiovisual production, lighting and technical delivery.","Coordinate the guest programme, partner involvement and media requirements.","Manage rehearsals, timing and show-day execution."],
 "international-tours-delegations":["Set the destinations, business outcomes and delegate needs before planning begins.","Coordinate international travel, transfers, accommodation and the full itinerary.","Schedule meetings, site visits and productive introductions with local organisations.","Align venues, suppliers and on-the-ground partners in each destination.","Support arrivals, logistics and delegate communication throughout the programme."],
 "award-shows":["Build the awards narrative, format and ceremony flow around your organisation.","Coordinate nominations, recognition moments and the experience for guests.","Manage stage production, audiovisual systems, lighting and rehearsals.","Plan seating, VIP arrivals, hospitality and catering arrangements.","Oversee show timing and smooth on-the-night delivery."],
 "venue-hotel-booking":["Understand your venue brief, location preferences, guest numbers and budget.","Source and compare spaces against capacity, facilities, access and pricing.","Coordinate venue proposals, commercial terms and booking documentation.","Manage room blocks, accommodation requirements and delegate arrangements.","Align confirmations, suppliers and key dates before the event."],
};
export const SERVICE_VISUALS:Record<string,ServiceVisual> = Object.fromEntries(
 Object.entries(names).map(([slug,entry])=>[slug,{
  lead:entry.lead,accent:entry.accent,background:entry.background,
  highlights:entry.highlightTitles.slice(0,4).map((title,i)=>({title,body:serviceBodies[slug][i]})),
  eventTypes:entry.eventTypes
 }])
);
