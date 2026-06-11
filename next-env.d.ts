// ---------------------------------------------------------------------------
// Zeltora demo data
// This is the only file you need to edit to change the fake businesses,
// customers, quote values, metrics, and follow-up history shown in the demo.
// ---------------------------------------------------------------------------

export type Stage =
  | "new"
  | "quote_sent"
  | "followup_1"
  | "followup_2"
  | "won"
  | "lost";

export type EventType = "quote" | "sms" | "email" | "call" | "status";

export interface FollowUpEvent {
  id: string;
  type: EventType;
  label: string;
  detail?: string;
  date: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  jobType: string;
  quoteValue: number;
  stage: Stage;
  lastContact: string;
  nextFollowUp: string;
  nextAction: string;
  notes: string;
  history: FollowUpEvent[];
}

export const STAGE_LABELS: Record<Stage, string> = {
  new: "New Lead",
  quote_sent: "Quote Sent",
  followup_1: "Follow-Up 1",
  followup_2: "Follow-Up 2",
  won: "Won",
  lost: "Lost",
};

export const STAGE_ORDER: Stage[] = [
  "new",
  "quote_sent",
  "followup_1",
  "followup_2",
  "won",
  "lost",
];

// Headline metrics shown on the dashboard
export const METRICS = [
  { label: "Total Quotes Sent", value: "42" },
  { label: "Quotes Followed Up", value: "31" },
  { label: "Jobs Won", value: "14" },
  { label: "Revenue Recovered", value: "$18,450", highlight: true },
  { label: "Quotes Pending", value: "11" },
];

export const SAMPLE_SMS =
  "Hi Sarah, just checking you received your quote for the glass pool fence repair. Happy to answer any questions — Zeltora Demo Plumbing.";

export const LEADS: Lead[] = [
  {
    id: "L-1042",
    name: "Sarah Mitchell",
    phone: "0412 558 102",
    jobType: "Glass pool fence repair",
    quoteValue: 2400,
    stage: "followup_1",
    lastContact: "Yesterday, 4:10 pm",
    nextFollowUp: "Tomorrow, 9:00 am",
    nextAction: "Email follow-up (day 3)",
    notes:
      "Two cracked panels, gate hinge replacement. Wants the job done before a family event on the 22nd. Mentioned a competitor quote — price sensitive but values speed.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $2,400",
        detail: "Quote #2381 emailed with itemised panel costs.",
        date: "Mon 8 Jun, 11:32 am",
      },
      {
        id: "E-2",
        type: "sms",
        label: "SMS follow-up (24h)",
        detail: SAMPLE_SMS,
        date: "Tue 9 Jun, 11:35 am",
      },
      {
        id: "E-3",
        type: "call",
        label: "Customer replied",
        detail: "Asked whether the gate hinge is included. Confirmed it is.",
        date: "Tue 9 Jun, 4:10 pm",
      },
    ],
  },
  {
    id: "L-1047",
    name: "Daniel Roberts",
    phone: "0431 904 277",
    jobType: "Emergency leak repair",
    quoteValue: 680,
    stage: "quote_sent",
    lastContact: "Today, 8:45 am",
    nextFollowUp: "Tomorrow, 8:45 am",
    nextAction: "SMS follow-up (24h)",
    notes:
      "Slow leak under kitchen sink, quoted on-site this morning. Said he'd 'check with his wife tonight'. High close probability if followed up quickly.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $680",
        detail: "Quoted on-site, copy texted and emailed.",
        date: "Today, 8:45 am",
      },
    ],
  },
  {
    id: "L-1038",
    name: "Amanda Wilson",
    phone: "0402 116 845",
    jobType: "Bathroom renovation quote",
    quoteValue: 8900,
    stage: "followup_2",
    lastContact: "3 days ago",
    nextFollowUp: "Fri 12 Jun, 10:00 am",
    nextAction: "Final reminder (day 7)",
    notes:
      "Full ensuite renovation. Comparing three quotes. Liked the tile supplier suggestion — send the gallery link with the final reminder.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $8,900",
        detail: "Detailed scope with fixtures allowance.",
        date: "Wed 3 Jun, 2:20 pm",
      },
      {
        id: "E-2",
        type: "sms",
        label: "SMS follow-up (24h)",
        detail:
          "Hi Amanda, just confirming your bathroom renovation quote arrived. Any questions, reply here any time.",
        date: "Thu 4 Jun, 2:22 pm",
      },
      {
        id: "E-3",
        type: "email",
        label: "Email follow-up (day 3)",
        detail: "Included two recent ensuite projects and tile options.",
        date: "Sat 6 Jun, 9:00 am",
      },
    ],
  },
  {
    id: "L-1049",
    name: "Chris Nguyen",
    phone: "0455 720 393",
    jobType: "Shopfront glass replacement",
    quoteValue: 4200,
    stage: "quote_sent",
    lastContact: "Yesterday, 1:15 pm",
    nextFollowUp: "Today, 1:15 pm",
    nextAction: "SMS follow-up (24h)",
    notes:
      "Cracked shopfront pane after attempted break-in. Insurance claim approved — needs invoice formatted for the insurer. Wants install outside trading hours.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $4,200",
        detail: "Toughened glass, after-hours install included.",
        date: "Yesterday, 1:15 pm",
      },
    ],
  },
  {
    id: "L-1051",
    name: "Megan O'Connor",
    phone: "0468 331 209",
    jobType: "Hot water system replacement",
    quoteValue: 1850,
    stage: "new",
    lastContact: "Today, 10:05 am",
    nextFollowUp: "Today, 3:00 pm",
    nextAction: "Send quote",
    notes:
      "System failed this morning, no hot water. Wants gas continuous flow. Site photos received — quote ready to send.",
    history: [
      {
        id: "E-1",
        type: "call",
        label: "Enquiry received",
        detail: "Called via Google Business Profile. Photos sent by SMS.",
        date: "Today, 10:05 am",
      },
    ],
  },
  {
    id: "L-1052",
    name: "Tom Hartley",
    phone: "0419 884 561",
    jobType: "Gas compliance inspection",
    quoteValue: 320,
    stage: "new",
    lastContact: "Today, 11:40 am",
    nextFollowUp: "Today, 4:30 pm",
    nextAction: "Send quote",
    notes: "Rental property compliance check before new tenancy. Agent-managed — CC the property manager on the quote.",
    history: [
      {
        id: "E-1",
        type: "email",
        label: "Enquiry received",
        detail: "Web form enquiry from property manager.",
        date: "Today, 11:40 am",
      },
    ],
  },
  {
    id: "L-1036",
    name: "Priya Sharma",
    phone: "0433 207 718",
    jobType: "Kitchen splashback install",
    quoteValue: 1150,
    stage: "followup_1",
    lastContact: "2 days ago",
    nextFollowUp: "Today, 5:00 pm",
    nextAction: "Email follow-up (day 3)",
    notes:
      "Coloured glass splashback, measurements confirmed. Waiting on her benchtop installer's dates before committing.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $1,150",
        date: "Sun 7 Jun, 3:40 pm",
      },
      {
        id: "E-2",
        type: "sms",
        label: "SMS follow-up (24h)",
        detail:
          "Hi Priya, just checking your splashback quote came through OK. Happy to hold the install slot for next week.",
        date: "Mon 8 Jun, 3:42 pm",
      },
    ],
  },
  {
    id: "L-1029",
    name: "Jack Williams",
    phone: "0427 660 184",
    jobType: "Blocked drain clearing",
    quoteValue: 440,
    stage: "won",
    lastContact: "Mon 8 Jun",
    nextFollowUp: "—",
    nextAction: "Request Google review",
    notes: "Booked same day after the 24-hour SMS. Job completed Monday — good candidate for a review request.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $440",
        date: "Fri 5 Jun, 9:10 am",
      },
      {
        id: "E-2",
        type: "sms",
        label: "SMS follow-up (24h)",
        date: "Sat 6 Jun, 9:12 am",
      },
      {
        id: "E-3",
        type: "status",
        label: "Marked as Won",
        detail: "Booked for Monday morning.",
        date: "Sat 6 Jun, 10:01 am",
      },
    ],
  },
  {
    id: "L-1024",
    name: "Linda Kovac",
    phone: "0408 415 932",
    jobType: "Full repipe — 3-bed home",
    quoteValue: 6700,
    stage: "won",
    lastContact: "Last Friday",
    nextFollowUp: "—",
    nextAction: "Schedule start date",
    notes:
      "Accepted after the day-3 email that included a payment plan option. Start date pencilled for the 16th.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $6,700",
        date: "Mon 1 Jun, 4:00 pm",
      },
      {
        id: "E-2",
        type: "sms",
        label: "SMS follow-up (24h)",
        date: "Tue 2 Jun, 4:02 pm",
      },
      {
        id: "E-3",
        type: "email",
        label: "Email follow-up (day 3)",
        detail: "Added staged payment option.",
        date: "Thu 4 Jun, 9:00 am",
      },
      {
        id: "E-4",
        type: "status",
        label: "Marked as Won",
        date: "Fri 5 Jun, 11:30 am",
      },
    ],
  },
  {
    id: "L-1019",
    name: "Ben Carter",
    phone: "0421 773 050",
    jobType: "Balustrade glass replacement",
    quoteValue: 3100,
    stage: "lost",
    lastContact: "Last Wednesday",
    nextFollowUp: "—",
    nextAction: "Add to 90-day re-engagement list",
    notes: "Went with a cheaper quote. Asked to keep his details — may revisit frameless option next year.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $3,100",
        date: "Mon 25 May, 1:20 pm",
      },
      {
        id: "E-2",
        type: "sms",
        label: "SMS follow-up (24h)",
        date: "Tue 26 May, 1:22 pm",
      },
      {
        id: "E-3",
        type: "email",
        label: "Email follow-up (day 3)",
        date: "Thu 28 May, 9:00 am",
      },
      {
        id: "E-4",
        type: "status",
        label: "Marked as Lost",
        detail: "Chose a cheaper competitor.",
        date: "Wed 3 Jun, 2:45 pm",
      },
    ],
  },
  {
    id: "L-1044",
    name: "Rachel Donnelly",
    phone: "0437 552 690",
    jobType: "Leak detection & repair",
    quoteValue: 920,
    stage: "followup_2",
    lastContact: "4 days ago",
    nextFollowUp: "Tomorrow, 9:00 am",
    nextAction: "Final reminder (day 7)",
    notes:
      "High water bill, suspected slab leak. Hesitant about detection cost — final reminder should mention the no-find discount.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $920",
        date: "Wed 3 Jun, 10:15 am",
      },
      {
        id: "E-2",
        type: "sms",
        label: "SMS follow-up (24h)",
        date: "Thu 4 Jun, 10:17 am",
      },
      {
        id: "E-3",
        type: "email",
        label: "Email follow-up (day 3)",
        date: "Sat 6 Jun, 9:00 am",
      },
    ],
  },
  {
    id: "L-1050",
    name: "Steve Mancini",
    phone: "0414 209 873",
    jobType: "Office partition glazing",
    quoteValue: 5400,
    stage: "quote_sent",
    lastContact: "Today, 9:20 am",
    nextFollowUp: "Tomorrow, 9:20 am",
    nextAction: "SMS follow-up (24h)",
    notes:
      "Fit-out for a new accounting office. Decision sits with the building owner — Steve is the contact. Quote valid 30 days.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $5,400",
        date: "Today, 9:20 am",
      },
    ],
  },
  {
    id: "L-1027",
    name: "Holly Tran",
    phone: "0461 338 514",
    jobType: "Frameless shower screen install",
    quoteValue: 780,
    stage: "won",
    lastContact: "Last Thursday",
    nextFollowUp: "—",
    nextAction: "Confirm install Friday",
    notes: "Accepted within an hour of the 24-hour SMS. Install booked for Friday morning.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $780",
        date: "Wed 3 Jun, 12:05 pm",
      },
      {
        id: "E-2",
        type: "sms",
        label: "SMS follow-up (24h)",
        date: "Thu 4 Jun, 12:07 pm",
      },
      {
        id: "E-3",
        type: "status",
        label: "Marked as Won",
        date: "Thu 4 Jun, 1:02 pm",
      },
    ],
  },
  {
    id: "L-1015",
    name: "Grant Ellis",
    phone: "0429 911 472",
    jobType: "Roof leak repair",
    quoteValue: 1300,
    stage: "lost",
    lastContact: "2 weeks ago",
    nextFollowUp: "—",
    nextAction: "Add to 90-day re-engagement list",
    notes: "Stopped responding after the final reminder. No reason given — likely deferred the work.",
    history: [
      {
        id: "E-1",
        type: "quote",
        label: "Quote sent — $1,300",
        date: "Mon 18 May, 8:50 am",
      },
      {
        id: "E-2",
        type: "sms",
        label: "SMS follow-up (24h)",
        date: "Tue 19 May, 8:52 am",
      },
      {
        id: "E-3",
        type: "email",
        label: "Email follow-up (day 3)",
        date: "Thu 21 May, 9:00 am",
      },
      {
        id: "E-4",
        type: "email",
        label: "Final reminder (day 7)",
        date: "Mon 25 May, 9:00 am",
      },
      {
        id: "E-5",
        type: "status",
        label: "Marked as Lost",
        detail: "No response after sequence completed.",
        date: "Mon 1 Jun, 9:00 am",
      },
    ],
  },
];

export function formatCurrency(value: number): string {
  return value.toLocaleString("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}
