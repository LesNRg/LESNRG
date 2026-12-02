// Blog posts for /blog.
//
// To add a post, copy one of the entries below, give it a unique `slug`,
// and put it at the top of the list. Posts show newest first by `date`.
// Each body block is either a paragraph ("p") or a subheading ("h2").

export type BlogBlock = { type: "p" | "h2"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  category: "Field Notes" | "Testing 101" | "Industry";
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  body: BlogBlock[];
};

const photo = (folder: string, file: string) =>
  `/new%20website%20photo/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`;

const LARGE = "ENEGYSTAR AND LARGE BUILDING";

export const posts: BlogPost[] = [
  {
    slug: "painters-of-the-greenwash",
    title: "Painters of the Greenwash: How Volume Rating Companies Cheapen Green Certification",
    date: "2026-12-02",
    category: "Industry",
    featured: true,
    description:
      "A green label is only as honest as the test behind it. Here is how high-volume rating companies turn certification into a paint job, and what owners and builders can do about it.",
    image: photo(LARGE, "six-fan-array-doorway.jpg"),
    imageAlt: "Six-fan blower door array set up in a commercial doorway",
    body: [
      {
        type: "p",
        text: "Every green certification ends the same way: a sticker on the electrical panel, a certificate in a closing folder, a line in a marketing brochure. Buyers, tenants, lenders and code officials all take that label at face value. They assume someone qualified walked the building, tested it, and confirmed it performs the way the paperwork says. Too often, that is not what happened. The label got painted on.",
      },
      { type: "h2", text: "The label is not the building" },
      {
        type: "p",
        text: "Programs like ENERGY STAR, Zero Energy Ready Home and HERS ratings were built on a simple idea: verify, don't trust. A third-party rater inspects the insulation before the drywall goes up, tests the house with a blower door and a duct tester when it is finished, and models the result. Done right, it is one of the few times anyone independent actually checks the work. Done fast and cheap, it becomes a rubber stamp that gives a mediocre building the same badge as a great one.",
      },
      { type: "h2", text: "Follow the money" },
      {
        type: "p",
        text: "The rater is hired and paid by the builder, the same party whose work is being graded. That conflict exists for every rater, including us. What makes the difference is how a company handles it. The largest rating firms win production builders and big multifamily developers by being the cheapest and the fastest, and the only way to be both is to spend less time in each building. Fewer site visits, thinner inspections, shorter tests. When a firm's business model depends on never being the reason a project slips, there is enormous pressure to find a way to pass.",
      },
      { type: "h2", text: "How the paint goes on" },
      {
        type: "p",
        text: "It rarely looks like outright fraud. It looks like shortcuts that are technically allowed and quietly abused. Sampling protocols let one tested home or unit stand in for several untested ones, which is reasonable for a builder with a proven track record and a disaster for one without it. Pre-drywall inspections get done from the doorway, or scheduled after the drywall is already up. Blower door tests get run once, with whatever number comes out, and nobody walks the building under pressure to find out why it leaks. Energy models get built from the plans instead of what was actually installed. Each shortcut saves an hour. Together they produce a certificate that describes a building that does not exist.",
      },
      { type: "h2", text: "Who pays for it" },
      {
        type: "p",
        text: "The builder doesn't pay for a greenwashed rating. The people who live and work in the building do. They pay through higher utility bills than the label promised, through cold rooms and drafty corners, through moisture problems that show up years later inside walls that nobody actually inspected. Honest builders pay too, because they end up competing against companies whose certifications cost less and mean less. And the programs themselves pay, because every greenwashed building teaches the public that the label is marketing.",
      },
      { type: "h2", text: "How to tell real verification from paint" },
      {
        type: "p",
        text: "Ask your rater who will be on site, and how many times. Ask to see pre-drywall inspection photos of your actual building, not a checklist with boxes ticked. Ask for the raw blower door and duct leakage results, including the test conditions, not just a pass or fail. Ask what happens when a unit fails. A good rater will tell you plainly that some buildings fail, explain why, and come back to retest after the fix. If a rater has never failed anything for you, that is not a sign your buildings are perfect.",
      },
      { type: "h2", text: "What we do instead" },
      {
        type: "p",
        text: "We are a small firm on purpose. The person who inspects the air barrier before drywall is the same person who runs the blower door at the end and signs the report. We test, we walk the building under pressure, and we show builders exactly where the air is going so they can fix it on the next one. Sometimes that means we are not the cheapest bid. We are fine with that. A certificate should mean the building was checked by someone who cared whether it passed for the right reasons.",
      },
    ],
  },
  {
    slug: "what-a-blower-door-test-measures",
    title: "What a Blower Door Test Actually Measures",
    date: "2026-12-02",
    category: "Testing 101",
    description: "CFM50, ACH50 and why one number tells you so much about a building.",
    image: photo(LARGE, "IMG_4864.JPG"),
    imageAlt: "Blower door fan and gauge mounted in an apartment entry door",
    body: [
      {
        type: "p",
        text: "A blower door is a calibrated fan sealed into an exterior doorway. We use it to push or pull air until the building sits at a fixed pressure difference with the outdoors, usually 50 pascals for homes and 75 for commercial buildings. At that point, every bit of air the fan moves is air leaking through the envelope somewhere else. The fan flow at 50 pascals is the CFM50. Divide it by the building volume and multiply by 60 and you get ACH50, the number of times the building's air would be replaced every hour at that pressure. It is a simple measurement, but it captures every gap, crack, chase and penetration at once, which is why codes and green programs rely on it.",
      },
    ],
  },
  {
    slug: "six-fans-one-doorway",
    title: "Six Fans, One Doorway",
    date: "2026-12-02",
    category: "Field Notes",
    description: "Why big buildings need a whole array of fans, and how we set one up.",
    image: photo(LARGE, "six-fan-array-doorway.jpg"),
    imageAlt: "Six-fan blower door array with a technician looking through the panel",
    body: [
      {
        type: "p",
        text: "One blower door fan can test a house. A school, an apartment building or a warehouse needs far more airflow to reach test pressure, so we stack fans into a single array. The setup in this photo is six fans in a double doorway, all mounted in one fabric panel and wired back to a single controller so they ramp together. Getting it right means picking a doorway with enough clearance, running each fan on its own circuit so nothing trips mid-test, and placing pressure taps where wind won't throw off the readings. The hole in the top right panel is for the most important instrument on site: a person checking that everything is sealed tight before we start.",
      },
    ],
  },
  {
    slug: "finding-leaks-with-smoke",
    title: "Finding Leaks With a Puff of Smoke",
    date: "2026-12-02",
    category: "Field Notes",
    description: "The blower door tells you how much a building leaks. Smoke tells you where.",
    image: photo(LARGE, "leak-detection-freight-elevator.jpg"),
    imageAlt: "Technician using a smoke pencil to find leaks around a freight elevator door",
    body: [
      {
        type: "p",
        text: "A blower door number tells you how leaky a building is. It doesn't tell you where. For that, we keep the fans running and walk the building with a smoke pencil. With the building under pressure, air rushes through every gap, and a small puff of smoke either gets pulled straight into the crack or blown away from it. Here we are checking the top of an old freight elevator door. Elevator shafts, stairwells and mechanical chases are some of the biggest leaks in any multistory building because they connect every floor to the roof. Finding them with smoke gives the contractor a specific fix list instead of a vague instruction to seal things up.",
      },
    ],
  },
  {
    slug: "sealing-the-roof-before-test-day",
    title: "Sealing the Roof Before Test Day",
    date: "2026-12-02",
    category: "Field Notes",
    description: "Intentional openings have to be closed before a whole building test. Here's what that looks like.",
    image: photo(LARGE, "roof-penetrations-sealed.jpg"),
    imageAlt: "Roof vent penetrations capped and taped before a whole building air leakage test",
    body: [
      {
        type: "p",
        text: "A whole building air leakage test measures the envelope, not the ventilation system. That means every intentional opening has to be closed off before we turn on the fans: exhaust fans, dryer vents, plumbing vents, fresh air intakes and dampers. On this Philadelphia roof, that meant pulling vent caps and taping over each pipe. It is slow, physical work, and it is the part of the job most often underestimated in scheduling. Skip a few openings and the building fails for reasons that have nothing to do with how well it was built. Over-seal and the test no longer reflects the real building. We agree on the preparation list with the project team before test day so there are no surprises.",
      },
    ],
  },
  {
    slug: "whats-in-the-road-case",
    title: "What's in the Road Case",
    date: "2026-12-02",
    category: "Field Notes",
    description: "A look at the gear that goes into a large building air leakage test.",
    image: photo(LARGE, "fan-case-staged-in-doorway.jpg"),
    imageAlt: "Road case of calibrated blower door fans staged at a building entrance",
    body: [
      {
        type: "p",
        text: "A large building test starts long before the first fan spins. Our fans travel in padded road cases along with the fabric door panels, frames, digital manometers, tubing, extension cords and rolls of tape. Every fan and gauge is calibrated, because the test result is only as good as the instruments behind it, and a report that ends up in front of a code official has to hold up. Staging the gear at the doorway first lets us check that everything made it on the truck and plan where each fan and pressure tap will go before the panels go up.",
      },
    ],
  },
  {
    slug: "pressurize-and-depressurize",
    title: "Why We Push and Pull",
    date: "2026-12-02",
    category: "Testing 101",
    description: "Testing in both directions gives a truer picture of how a building leaks.",
    image: photo(LARGE, "IMG_1295.JPG"),
    imageAlt: "Two blower door fans stacked in a corridor doorway",
    body: [
      {
        type: "p",
        text: "Air leaks don't always behave the same in both directions. A flap of house wrap or a loose weatherstrip can close tight when pushed one way and open up when pulled the other. That is why many commercial specifications, including the Army Corps of Engineers protocol, call for both pressurization and depressurization, and why we often run both on residential tests too. We take readings at several pressures in each direction and fit a curve through them. The average of the two directions is a more honest number than either one alone, and a big gap between them is a clue that something in the envelope is moving.",
      },
    ],
  },
  {
    slug: "pre-drywall-inspections",
    title: "Pre-Drywall: The Last Chance to See the Air Barrier",
    date: "2026-12-02",
    category: "Testing 101",
    description: "Why the inspection before drywall matters more than the test at the end.",
    image: photo(LARGE, "IMG_1342.JPG"),
    imageAlt: "Insulated wall and ceiling framing ready for a pre-drywall inspection",
    body: [
      {
        type: "p",
        text: "Once the drywall goes up, the air barrier and insulation disappear for the life of the building. The pre-drywall inspection is the only time anyone can see whether the insulation fills the cavities, whether the air sealing at top plates and penetrations was actually done, and whether the tricky spots like tub walls and attic kneewalls got their backing. For ENERGY STAR and Zero Energy Ready Home projects it is required. Even when it isn't, it is the cheapest quality check a builder can buy, because every problem we find before drywall costs minutes to fix instead of days.",
      },
    ],
  },
  {
    slug: "duct-leakage-testing",
    title: "Duct Leakage: Total vs. Leakage to Outside",
    date: "2026-12-02",
    category: "Testing 101",
    description: "Two duct tests, two different questions. Here's the difference.",
    image: photo(LARGE, "IMG_7166.JPG"),
    imageAlt: "Duct leakage tester connected to a duct system",
    body: [
      {
        type: "p",
        text: "Leaky ducts waste the air you paid to heat or cool. We test them with a duct blaster, a small calibrated fan that pressurizes the duct system to 25 pascals while the registers are taped off. Total leakage measures every leak in the system, wherever it goes. Leakage to outside runs the blower door at the same time so leaks into conditioned space don't count, which isolates the air that is actually lost to attics, crawlspaces and the outdoors. Codes and programs specify which one they want, and the right choice can be the difference between a pass and a fail on the same ductwork.",
      },
    ],
  },
  {
    slug: "unit-compartmentalization",
    title: "Testing Apartments One Unit at a Time",
    date: "2026-12-02",
    category: "Testing 101",
    description: "Compartmentalization testing keeps air, smells and smoke from moving between apartments.",
    image: photo(LARGE, "IMG_7968.JPG"),
    imageAlt: "Blower door set up in an apartment entry door for a unit test",
    body: [
      {
        type: "p",
        text: "In an apartment building, the walls between units matter as much as the exterior walls. Compartmentalization testing puts a blower door in each unit's entry door and measures leakage through all six sides, including the floor, ceiling and party walls. The 2021 IECC limit is 0.3 CFM50 per square foot of enclosure area for attached dwellings up to three stories, and every unit has to pass on its own. A tight unit doesn't just save energy. It keeps cooking smells, cigarette smoke, noise and pests from traveling next door.",
      },
    ],
  },
  {
    slug: "wind-weather-and-test-day",
    title: "Wind, Weather and Test Day",
    date: "2026-12-02",
    category: "Field Notes",
    description: "Why the weather decides when we can test, especially on tall buildings.",
    image: photo(LARGE, "IMG_7897.JPG"),
    imageAlt: "Multistory building under construction",
    body: [
      {
        type: "p",
        text: "Before every test, we measure the pressure difference across the envelope with the fans off. Wind gusts and the temperature difference between inside and outside both push on the building, and if that baseline noise is too large, the result can't be trusted. Tall buildings are the hardest because warm air rising inside creates stack effect, with different pressures at the bottom and top. On big jobs we place gauges at several heights and watch the forecast closely. Sometimes the right call is to reschedule, which costs a day. Reporting a number we don't believe costs a lot more.",
      },
    ],
  },
  {
    slug: "thermal-imaging-and-blower-doors",
    title: "Infrared Cameras Work Better With the Fans On",
    date: "2026-12-02",
    category: "Testing 101",
    description: "Pairing thermal imaging with a blower door turns faint clues into clear leak maps.",
    image: photo(LARGE, "blower-door-test-in-progress.jpg"),
    imageAlt: "Six-fan blower door array running during a whole building test",
    body: [
      {
        type: "p",
        text: "A thermal camera shows surface temperatures, not air leaks. On a calm day, a leak and a patch of missing insulation can look almost the same. Run a blower door at the same time and the picture changes. Outside air streaming through a gap leaves a streaky, finger-like pattern that grows the longer the fans run, while missing insulation stays a steady block. That difference lets us tell the contractor which problem they are looking at and what fixes it. It works best with a good temperature difference between inside and outside, so we plan infrared work for the colder or hotter months whenever we can.",
      },
    ],
  },
];

export const sortedPosts = [...posts].sort((a, b) => {
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  return b.date.localeCompare(a.date);
});

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
