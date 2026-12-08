export interface ChapterPerson {
  name: string;
  role: string;
  city: string;
}

export interface ChapterEvent {
  title: string;
  date: string;
  location: string;
  type: "online" | "in-person";
  description: string;
}

export interface ChapterInfo {
  slug: string;
  shortCode: string;
  name: string;
  region: string;
  contact: string;
  state: string;
  landmarkName: string;
  landmarkImage: string;
  accentGradient: string;
  people: ChapterPerson[];
  events: ChapterEvent[];
  activities: string[];
}

export const chaptersData: ChapterInfo[] = [
  {
    slug: "california",
    shortCode: "CA-N",
    name: "California Chapter",
    region: "San Francisco Bay Area & Silicon Valley",
    contact: "california@odishasociety.org",
    state: "CA",
    landmarkName: "Golden Gate Bridge, San Francisco",
    landmarkImage: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#B31842] to-[#ECA445]",
    people: [
      { name: "Subrat Mohanty", role: "Chapter President", city: "Fremont, CA" },
      { name: "Snigdha Hota", role: "National Secretary & Advisor", city: "Fremont, CA" },
      { name: "Ananya Patnaik", role: "Cultural Coordinator", city: "San Jose, CA" },
    ],
    events: [
      {
        title: "Bay Area Utkal Dibasa & Cultural Gala",
        date: "April 18, 2026",
        location: "Cubberley Community Center, Palo Alto, CA",
        type: "in-person",
        description: "Annual statehood celebration featuring Odissi dance, Sambalpuri folk performances, and authentic Odisha cuisine.",
      },
      {
        title: "Silicon Valley Odia Tech & AI Mixer",
        date: "May 16, 2026",
        location: "Santa Clara / Virtual Hybrid",
        type: "online",
        description: "Networking and mentorship evening for Bay Area engineers, founders, and students.",
      },
    ],
    activities: [
      "Weekend Odia Pathashala classes across Fremont and Cupertino",
      "Annual Rath Yatra community prasad seva at Bay Area temples",
      "Bay Area Second Harvest Food Bank volunteer drives",
    ],
  },
  {
    slug: "southern-california",
    shortCode: "SoCal",
    name: "Southern California Chapter",
    region: "Greater Los Angeles & San Diego",
    contact: "socal@odishasociety.org",
    state: "CA",
    landmarkName: "Santa Monica & Los Angeles Coast",
    landmarkImage: "https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#093060] to-[#B31842]",
    people: [
      { name: "Manas Ranjan Das", role: "Chapter President", city: "Irvine, CA" },
      { name: "Ipsita Mishra", role: "Vice President", city: "Pasadena, CA" },
      { name: "Rohan Panda", role: "Youth Representative", city: "San Diego, CA" },
    ],
    events: [
      {
        title: "SoCal Raja Parba & Summer Picnic",
        date: "June 14, 2026",
        location: "Mason Regional Park, Irvine, CA",
        type: "in-person",
        description: "Outdoor festival celebrating Raja with traditional pithas, swings, and family games.",
      },
      {
        title: "Kumar Purnima Moonlight Cultural Night",
        date: "October 24, 2026",
        location: "Cerritos Performing Arts Hall, CA",
        type: "in-person",
        description: "Evening of Odia music, drama, and youth talent showcase.",
      },
    ],
    activities: [
      "Odia Language & Heritage Circle in Orange County",
      "Coastal beach cleanups and senior wellness outreach",
      "Youth Classical Music & Odissi workshops",
    ],
  },
  {
    slug: "pacific-northwest",
    shortCode: "PNW",
    name: "Pacific Northwest Chapter",
    region: "Seattle, Bellevue, WA & Portland, OR",
    contact: "pnw@odishasociety.org",
    state: "WA / OR",
    landmarkName: "Space Needle & Seattle Skyline",
    landmarkImage: "https://images.unsplash.com/photo-1502175353174-a7a70e73b362?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#0F766E] to-[#093060]",
    people: [
      { name: "Biswajit Sahoo", role: "Chapter President", city: "Bellevue, WA" },
      { name: "Pragyan Parimita", role: "General Secretary", city: "Redmond, WA" },
      { name: "Satyajit Nayak", role: "Treasurer", city: "Portland, OR" },
    ],
    events: [
      {
        title: "Seattle Utkal Dibasa Celebration",
        date: "April 11, 2026",
        location: "Bellevue High Performing Arts Center, WA",
        type: "in-person",
        description: "Community gathering with classical Odissi recitals and community dinner.",
      },
    ],
    activities: [
      "PNW Odia Pathashala virtual & Bellevue weekend sessions",
      "Hiking & outdoor fellowship club across Cascade trails",
      "Annual winter coat & food drive in Greater Seattle",
    ],
  },
  {
    slug: "midwest",
    shortCode: "MW",
    name: "Midwest Chapter",
    region: "Chicago, IL, Naperville & Milwaukee, WI",
    contact: "midwest@odishasociety.org",
    state: "IL / WI",
    landmarkName: "Chicago River & Cloud Gate Skyline",
    landmarkImage: "https://images.unsplash.com/photo-1494522855154-9297ac14b55f?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#093060] to-[#ECA445]",
    people: [
      { name: "Sanjeeb Rout", role: "National Treasurer & Chapter Lead", city: "Chicago, IL" },
      { name: "Lalatendu Mohanty", role: "Past President & Advisor", city: "Naperville, IL" },
      { name: "Madhusmita Kar", role: "Cultural Secretary", city: "Schaumburg, IL" },
    ],
    events: [
      {
        title: "Chicagoland Saraswati Puja & Youth Awards",
        date: "February 7, 2026",
        location: "Naperville Community Hall, IL",
        type: "in-person",
        description: "Traditional puja, Haate Khadi ceremony for young learners, and cultural program.",
      },
      {
        title: "Midwest Road-to-Minneapolis Convention Rally",
        date: "May 23, 2026",
        location: "Virtual / Chicago",
        type: "online",
        description: "Coordinating Midwest carpools, cultural troupe rehearsals, and volunteer teams for the 57th Convention.",
      },
    ],
    activities: [
      "Naperville Odia Language School & Literature Circle",
      "Greater Chicago Food Depository volunteer Saturdays",
      "Rath Yatra celebration at Hindu Temple of Greater Chicago",
    ],
  },
  {
    slug: "michigan",
    shortCode: "MI",
    name: "Michigan Chapter",
    region: "Detroit, Troy, Ann Arbor & Grand Rapids",
    contact: "michigan@odishasociety.org",
    state: "MI",
    landmarkName: "Detroit Riverfront & Great Lakes",
    landmarkImage: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#1E3A8A] to-[#0D9488]",
    people: [
      { name: "Gyan Ranjan Mohanty", role: "Past President & Patron", city: "Troy, MI" },
      { name: "Debasis Rath", role: "Chapter President", city: "Farmington Hills, MI" },
      { name: "Smita Behera", role: "Cultural Director", city: "Ann Arbor, MI" },
    ],
    events: [
      {
        title: "Michigan Annual Summer Picnic & Sports Day",
        date: "July 18, 2026",
        location: "Kensington Metropark, Milford, MI",
        type: "in-person",
        description: "Family picnic with cricket, badminton, traditional Odia lunch, and youth games.",
      },
    ],
    activities: [
      "Troy & Ann Arbor Odia Pathashala weekend classes",
      "Automotive & STEM career mentoring for university students",
      "Annual Ganesh Puja & Kumar Purnima cultural nights",
    ],
  },
  {
    slug: "ohio",
    shortCode: "OH",
    name: "Ohio Chapter",
    region: "Columbus, Cleveland, Dublin & Cincinnati",
    contact: "ohio@odishasociety.org",
    state: "OH",
    landmarkName: "Columbus Scioto Mile Skyline",
    landmarkImage: "https://images.unsplash.com/photo-1565402170291-8491f14678db?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#B31842] to-[#7E5836]",
    people: [
      { name: "Sushmita Rajhans", role: "Past President & Advisor", city: "Columbus, OH" },
      { name: "Tapaswini Panda", role: "Chapter President", city: "Dublin, OH" },
      { name: "Alok Senapati", role: "Chapter Treasurer", city: "Cleveland, OH" },
    ],
    events: [
      {
        title: "Ohio Utkal Dibasa & Literary Evening",
        date: "April 4, 2026",
        location: "Dublin Community Recreation Center, OH",
        type: "in-person",
        description: "Celebrating Odisha's heritage with poetry, classical vocal music, and youth awards.",
      },
    ],
    activities: [
      "Mid-Ohio Food Collective monthly volunteer shifts",
      "Ohio Odia Drama & Theater Workshop",
      "Medical & wellness awareness webinars",
    ],
  },
  {
    slug: "new-england",
    shortCode: "NE",
    name: "New England Chapter",
    region: "Boston, Cambridge, MA, NH & Rhode Island",
    contact: "newengland@odishasociety.org",
    state: "MA / RI",
    landmarkName: "Boston Charles River & Beacon Hill",
    landmarkImage: "https://images.unsplash.com/photo-1501979376754-2ff867a4f659?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#093060] to-[#1D4ED8]",
    people: [
      { name: "Bijoy K. Misra", role: "Senior Advisor", city: "Boston, MA" },
      { name: "Smaraki Mohanty", role: "Chapter President", city: "Lexington, MA" },
      { name: "Ritwik Dash", role: "University Liaison", city: "Cambridge, MA" },
    ],
    events: [
      {
        title: "New England Odia Sahitya & Academic Forum",
        date: "May 2, 2026",
        location: "MIT / Cambridge Community Hall, MA",
        type: "in-person",
        description: "Symposium bringing together scholars, students, and families across New England.",
      },
    ],
    activities: [
      "Boston Odia Pathashala & Youth Debate Club",
      "Welcome orientation for incoming Odia graduate students",
      "Annual Autumn Foliage Hike & Cultural Potluck",
    ],
  },
  {
    slug: "new-jersey",
    shortCode: "NJ",
    name: "New Jersey Chapter",
    region: "Edison, Princeton, Jersey City & Central NJ",
    contact: "newjersey@odishasociety.org",
    state: "NJ",
    landmarkName: "Princeton & Central New Jersey",
    landmarkImage: "https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#B31842] to-[#093060]",
    people: [
      { name: "Chandan Tripathy", role: "Chapter President", city: "Edison, NJ" },
      { name: "Monali Swain", role: "General Secretary", city: "Princeton, NJ" },
      { name: "Soumya Ranjan", role: "Youth Lead", city: "Plainsboro, NJ" },
    ],
    events: [
      {
        title: "Tri-State Jagannath Rath Yatra Seva",
        date: "June 27, 2026",
        location: "Edison, NJ",
        type: "in-person",
        description: "Grand chariot procession, bhajan sandhya, and community mahaprasad.",
      },
    ],
    activities: [
      "Central NJ Odia Pathashala (100+ enrolled students)",
      "Annual Blood Drive & Health Screening Camp",
      "Senior Citizens Cultural Fellowship Afternoon",
    ],
  },
  {
    slug: "new-york",
    shortCode: "NY",
    name: "New York Chapter",
    region: "New York City, Queens & Long Island",
    contact: "newyork@odishasociety.org",
    state: "NY",
    landmarkName: "Manhattan Skyline & Hudson River",
    landmarkImage: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#141A24] to-[#B31842]",
    people: [
      { name: "Siddharth Mohapatra", role: "Chapter President", city: "Queens, NY" },
      { name: "Priyadarshini Sahu", role: "Cultural Secretary", city: "Long Island, NY" },
      { name: "Niharika Das", role: "Treasurer", city: "Manhattan, NY" },
    ],
    events: [
      {
        title: "NYC Odissi & Classical Arts Showcase",
        date: "May 30, 2026",
        location: "Flushing Town Hall, Queens, NY",
        type: "in-person",
        description: "Evening of classical Odissi dance, Gotipua traditions, and Odia culinary showcase.",
      },
    ],
    activities: [
      "New York City Odia Cultural & Literary Salon",
      "Community kitchen volunteering across Queens & Brooklyn",
      "Youth Performing Arts & Music Mentoring",
    ],
  },
  {
    slug: "mid-atlantic",
    shortCode: "MD/DC",
    name: "Mid-Atlantic Chapter",
    region: "Maryland, Washington DC & Northern Virginia",
    contact: "midatlantic@odishasociety.org",
    state: "MD / DC / VA",
    landmarkName: "Washington Monument & National Mall",
    landmarkImage: "https://images.unsplash.com/photo-1501466044931-62695aada8e9?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#093060] to-[#7E5836]",
    people: [
      { name: "Utkal Nayak", role: "OSA National VP & Chapter Leader", city: "Sparks, MD" },
      { name: "Sushant Satpathy", role: "Past President & Patron", city: "Washington DC" },
      { name: "Brundaban Patra", role: "Senior Advisor", city: "Maryland" },
    ],
    events: [
      {
        title: "DMV Utkal Dibasa & Community Gala",
        date: "April 12, 2026",
        location: "Rockville, MD",
        type: "in-person",
        description: "Flagship DMV celebration uniting Maryland, DC, and Northern Virginia families.",
      },
    ],
    activities: [
      "DMV Odia Pathashala & Youth Leadership Guild",
      "Civic engagement & Capitol Hill cultural representation",
      "Seasonal food pantry drives across Montgomery & Fairfax counties",
    ],
  },
  {
    slug: "carolinas",
    shortCode: "NC/SC",
    name: "Carolinas Chapter",
    region: "Charlotte, Raleigh, Durham, NC & SC",
    contact: "carolinas@odishasociety.org",
    state: "NC / SC",
    landmarkName: "Charlotte Uptown Skyline",
    landmarkImage: "https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#093060] to-[#0D9488]",
    people: [
      { name: "Dhirendra Kar", role: "Past President & Advisor", city: "Raleigh, NC" },
      { name: "Satyapriya Mishra", role: "Chapter President", city: "Charlotte, NC" },
      { name: "Ankita Pattnaik", role: "Cultural Lead", city: "Cary, NC" },
    ],
    events: [
      {
        title: "Carolinas Kumar Purnima & Drama Festival",
        date: "October 25, 2026",
        location: "Cary Arts Center, NC",
        type: "in-person",
        description: "Original Odia stage play, classical dance, and festive community dinner.",
      },
    ],
    activities: [
      "Research Triangle & Charlotte Odia Pathashala",
      "Habitat for Humanity Carolinas volunteer builds",
      "Newcomer family welcome & mentorship network",
    ],
  },
  {
    slug: "southern",
    shortCode: "GA/AL",
    name: "Southern Chapter",
    region: "Atlanta, Alpharetta, GA & Alabama",
    contact: "southern@odishasociety.org",
    state: "GA / AL",
    landmarkName: "Atlanta Midtown & Piedmont Park",
    landmarkImage: "https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#B31842] to-[#ECA445]",
    people: [
      { name: "Nageswar Rajanala", role: "OSA National President", city: "Nashville, TN" },
      { name: "Rakesh Mohanty", role: "Chapter President", city: "Alpharetta, GA" },
      { name: "Swati Tripathy", role: "Secretary", city: "Atlanta, GA" },
    ],
    events: [
      {
        title: "Atlanta Utkal Dibasa & Cultural Showcase",
        date: "April 19, 2026",
        location: "Alpharetta, GA",
        type: "in-person",
        description: "Regional celebration of Odia heritage, music, and youth scholarships.",
      },
    ],
    activities: [
      "Greater Atlanta Odia Pathashala",
      "Atlanta Community Food Bank volunteer days",
      "Annual Saraswati Puja & Raja Parba picnics",
    ],
  },
  {
    slug: "florida",
    shortCode: "FL",
    name: "Florida Chapter",
    region: "Tampa, Orlando, Jacksonville & Miami",
    contact: "florida@odishasociety.org",
    state: "FL",
    landmarkName: "Miami & Tampa Coastal Skyline",
    landmarkImage: "https://images.unsplash.com/photo-1535498730771-e735b998cd64?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#0D9488] to-[#093060]",
    people: [
      { name: "Bibhu Prasad Padhi", role: "Chapter President", city: "Tampa, FL" },
      { name: "Sujata Mohanty", role: "Vice President", city: "Orlando, FL" },
      { name: "Kalyan Jena", role: "Cultural Coordinator", city: "Jacksonville, FL" },
    ],
    events: [
      {
        title: "Sunshine State Odia Beach Picnic & Cultural Day",
        date: "March 28, 2026",
        location: "Clearwater / Tampa Bay, FL",
        type: "in-person",
        description: "Spring coastal gathering with Odia delicacies, games, and cultural fellowship.",
      },
    ],
    activities: [
      "Central & South Florida Odia Family Network",
      "Hurricane readiness & community mutual-aid support",
      "Youth music and heritage showcase",
    ],
  },
  {
    slug: "southwest-texas",
    shortCode: "TX",
    name: "Southwest Texas Chapter",
    region: "Dallas-Fort Worth, Houston, Austin & San Antonio",
    contact: "texas@odishasociety.org",
    state: "TX",
    landmarkName: "Dallas Skyline & Reunion Tower",
    landmarkImage: "https://images.unsplash.com/photo-1545194445-dddb8f4487c6?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#B31842] to-[#92400E]",
    people: [
      { name: "Sikhanda Satapathy", role: "Past President & Advisor", city: "Austin, TX" },
      { name: "Pravat Kumar Sahu", role: "Chapter President", city: "Plano, TX" },
      { name: "Rashmi Rekha", role: "Cultural Secretary", city: "Houston, TX" },
    ],
    events: [
      {
        title: "DFW & Houston Joint Utkal Dibasa",
        date: "April 25, 2026",
        location: "Plano, TX",
        type: "in-person",
        description: "Grand Texas celebration following the 2025 Dallas National Convention.",
      },
    ],
    activities: [
      "DFW, Houston & Austin Odia Pathashala centers",
      "North Texas Food Bank & Houston humanitarian drives",
      "Annual Raja Parba & Rath Yatra celebrations",
    ],
  },
  {
    slug: "canada",
    shortCode: "CAN",
    name: "Canada Chapter",
    region: "Greater Toronto, Mississauga, Ottawa & Montreal",
    contact: "canada@odishasociety.org",
    state: "ON / QC, Canada",
    landmarkName: "Toronto Skyline & CN Tower",
    landmarkImage: "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=80",
    accentGradient: "from-[#B31842] to-[#093060]",
    people: [
      { name: "Amiya Ranjan Panda", role: "Chapter President", city: "Mississauga, ON" },
      { name: "Subhashree Nayak", role: "General Secretary", city: "Toronto, ON" },
      { name: "Gourav Mohanty", role: "Ottawa & Montreal Lead", city: "Ottawa, ON" },
    ],
    events: [
      {
        title: "Canada Utkal Dibasa & Maple-Odia Cultural Night",
        date: "April 18, 2026",
        location: "Mississauga Living Arts Centre, ON",
        type: "in-person",
        description: "Celebrating Odia heritage across Ontario and Quebec with classical dance and music.",
      },
    ],
    activities: [
      "Greater Toronto Odia Pathashala & Newcomer Settlement Support",
      "Annual Rath Yatra at Centre Island / Toronto",
      "Daily Bread Food Bank volunteer drives",
    ],
  },
];
