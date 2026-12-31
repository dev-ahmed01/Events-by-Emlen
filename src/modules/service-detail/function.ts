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
 "cxo-meetups":["Define the right executive audience.","Design an intimate, high-trust setting.","Find the right room and hospitality.","Coordinate hosts and attendees.","Support follow-up conversations."],
 "business-networking":["Invite the people who should connect.","Shape a purposeful networking format.","Make outreach and RSVP simple.","Keep the guest journey coordinated.","Help conversations continue afterwards."],
 "business-launch":["Plan around the message and moment.","Bring the right audience into the room.","Coordinate AV, stage and production.","Align press, partners and guests.","Keep the launch running to plan."],
 "international-tours-delegations":["Set clear destinations and objectives.","Coordinate travel and the programme.","Arrange meetings and site visits.","Connect with local partners.","Support delegates on the ground."],
 "award-shows":["Shape the story of the ceremony.","Plan recognition and guest journeys.","Coordinate stage, sound and lighting.","Manage guests and hospitality.","Oversee the event programme."],
 "venue-hotel-booking":["Start with your practical requirements.","Compare suitable venues and rates.","Coordinate contracts and bookings.","Manage hotel room requirements.","Keep suppliers and dates aligned."],
};
export const SERVICE_VISUALS:Record<string,ServiceVisual> = Object.fromEntries(
 Object.entries(names).map(([slug,entry])=>[slug,{
  lead:entry.lead,accent:entry.accent,background:entry.background,
  highlights:entry.highlightTitles.slice(0,4).map((title,i)=>({title,body:serviceBodies[slug][i]})),
  eventTypes:entry.eventTypes
 }])
);
