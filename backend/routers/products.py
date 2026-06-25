from fastapi import APIRouter
from database import get_db
from models import Product

router = APIRouter()

# Canonical catalog — served from DB if seeded, otherwise from this fallback.
CATALOG: list[dict] = [
    {
        "slug": "footruck-apollo", "name": "Footruck Apollo",
        "tagline": "The Food Truck Launch Pad.", "category": "Professional", "status": "Live",
        "blurb": "Everything a food truck operator needs to launch, run, and grow — from compliance to customer engagement.",
        "who": "Food truck owners, operators, and aspiring mobile food entrepreneurs.",
        "features": ["Business setup & compliance toolkit", "Menu management & real-time pricing",
                     "Location tracking & scheduling", "Customer engagement & loyalty",
                     "THE FOUNDRY custom-shop tier", "Inventory & cost controls"],
        "live_url": "https://footruck-apollo.vercel.app", "badge": "THE FOUNDRY",
    },
    {
        "slug": "capkids", "name": "CapKids",
        "tagline": "Cooking, for the next generation.", "category": "Professional", "status": "In Build",
        "blurb": "CIA-trained robot chef Cap guides kids through real culinary skills.",
        "who": "Kids ages 7–12, 13–16, and 17+.",
        "features": ["Cap — CIA-trained robot chef mascot", "Three progressive age tiers",
                     "Technique-first culinary curriculum", "Real recipes from professional kitchens",
                     "Achievement & skill-level tracking", "Parent & guardian dashboard"],
    },
    {
        "slug": "allergen-shield", "name": "AllergenShield",
        "tagline": "Allergen safety, locked down.", "category": "Professional", "status": "In Build",
        "blurb": "End-to-end allergen management built for professional kitchens.",
        "who": "Restaurant operators, kitchen managers, and front-of-house staff.",
        "features": ["Menu-level allergen tagging", "Cross-contamination tracking", "Staff training modules",
                     "Customer-facing allergen transparency", "Incident logging", "Regulatory compliance tools"],
    },
    {
        "slug": "venue-iq", "name": "Venue IQ",
        "tagline": "Intelligence for the room.", "category": "Professional", "status": "In Build",
        "blurb": "Real-time venue intelligence for operators who need to know what's happening in the room right now.",
        "who": "Venue operators, event managers, and hospitality directors.",
        "features": ["Live occupancy & flow tracking", "Revenue-per-seat analytics", "Event & booking management",
                     "Staff deployment optimization", "Competitor benchmarking", "Predictive demand modeling"],
    },
    {
        "slug": "restaurateur-pro", "name": "Restaurateur Pro",
        "tagline": "Concept-to-open, one toolkit.", "category": "Professional", "status": "Concept",
        "blurb": "From napkin sketch to opening night — the complete toolkit for building a restaurant concept.",
        "who": "Aspiring restaurateurs, consultants, and hospitality investors.",
        "features": ["Concept development framework", "Business plan builder", "Build-out cost estimator",
                     "Menu concept & food-cost modeling", "Staffing & training planner", "Opening-day master checklist"],
    },
    {
        "slug": "hotel-resort-developer", "name": "Hotel / Resort Developer",
        "tagline": "Big-build hospitality planning.", "category": "Professional", "status": "Concept",
        "blurb": "Large-scale hospitality development from feasibility through opening.",
        "who": "Hotel developers, resort operators, and hospitality investors.",
        "features": ["Feasibility & site analysis", "Brand & concept alignment", "F&B outlet planning",
                     "Staffing model builder", "Pre-opening master checklist", "Revenue projection tools"],
    },
    {
        "slug": "menu-maestro", "name": "Menu Maestro",
        "tagline": "Menus that sell.", "category": "Professional", "status": "Concept",
        "blurb": "Menu engineering from the ground up — design, psychology, pricing, and profitability.",
        "who": "Chefs, restaurant owners, and F&B directors.",
        "features": ["Menu engineering matrix", "Item profitability scoring", "Psychological pricing tools",
                     "Layout & design templates", "Seasonal rotation planning", "A/B performance tracking"],
    },
    {
        "slug": "maestro-vaultspace", "name": "Maestro + VaultSpace",
        "tagline": "Your second brain, on the line.", "category": "Life Management", "status": "Live",
        "blurb": "Personal command center meets secure vault.",
        "who": "Operators, professionals, and anyone who needs to run their life like a tight kitchen.",
        "features": ["Personal command dashboard (Maestro)", "Encrypted document vault (VaultSpace)",
                     "Task & priority management", "Calendar & commitment tracking",
                     "Emergency information access", "Family / team sharing options"],
    },
    {
        "slug": "fusebox", "name": "FUSEBOX",
        "tagline": "Where the night starts.", "category": "Consumer · DUSK Hub", "status": "Live",
        "blurb": "The ignition point for your night out.",
        "who": "Urban professionals and nightlife enthusiasts.",
        "features": ["Real-time venue discovery", "Live event aggregation", "Group coordination tools",
                     "Exclusive member access", "Smart night-out recommendations", "Integrated reservations"],
    },
    {
        "slug": "dusk", "name": "DUSK",
        "tagline": "The nightlife hub.", "category": "Consumer · DUSK Hub", "status": "In Build",
        "blurb": "The central operating system for nightlife.",
        "who": "Nightlife venues, promoters, and the urban social crowd.",
        "features": ["Venue management for operators", "Patron-facing discovery layer", "Promoter tools & analytics",
                     "VIP & table management", "Live capacity feed", "Night-of communications"],
    },
    {
        "slug": "round-table", "name": "Round Table",
        "tagline": "Walkie-talkie-first crew comms.", "category": "Consumer · DUSK Hub", "status": "In Build",
        "blurb": "Push-to-talk crew communication built for the chaos of a night out.",
        "who": "Friend groups, event staff, and anyone who needs instant voice coordination.",
        "features": ["Push-to-talk voice channels", "Live location sharing", "Group rooms (up to 20)",
                     "Text fallback mode", "Low-latency audio engine", "Works in loud environments"],
    },
    {
        "slug": "vine-barrel-foxhounds", "name": "Vine & Barrel / Foxhounds",
        "tagline": "Drink, discovered.", "category": "Consumer · DUSK Hub", "status": "In Build",
        "blurb": "Wine, spirits, and craft beer discovery — from bottle to bar.",
        "who": "Wine and spirits enthusiasts, collectors, and serious drinkers.",
        "features": ["Curated wine & spirit discovery", "Tasting note library", "Cellar management (Vine & Barrel)",
                     "Bar hunt & venue matching (Foxhounds)", "Expert review aggregation",
                     "Purchase tracking & smart recommendations"],
    },
    {
        "slug": "valet-captain", "name": "Valet Captain",
        "tagline": "Valet, elevated.", "category": "Consumer · DUSK Hub", "status": "Concept",
        "blurb": "Modern valet management for venues that want their guests' first and last impression to be perfect.",
        "who": "Upscale venues, hotels, and event spaces with valet operations.",
        "features": ["Digital valet ticketing", "Vehicle tracking & retrieval", "Integrated payment processing",
                     "Guest notification system", "Tip management", "Damage documentation & photo capture"],
    },
    {
        "slug": "pubhub", "name": "PUBHUB",
        "tagline": "The pub, connected.", "category": "Consumer · DUSK Hub", "status": "Concept",
        "blurb": "The modern pub community — discovery, loyalty, and live events for the neighborhood bar.",
        "who": "Pub regulars, craft beer enthusiasts, and neighborhood bar owners.",
        "features": ["Local pub discovery", "Loyalty & rewards program", "Live music & event listings",
                     "Tab management", "Community boards", "Trivia & game-night tools"],
    },
    {
        "slug": "plate-me", "name": "PLATE ME",
        "tagline": "The food, found.", "category": "Consumer · DUSK Hub", "status": "Concept",
        "blurb": "Hyper-specific food discovery for people who actually care what they eat.",
        "who": "Food enthusiasts, culinary explorers, and serious eaters.",
        "features": ["Dish-level discovery (not just the restaurant)", "Chef & kitchen spotlight",
                     "Dietary preference engine", "Off-menu item tracking",
                     "Neighborhood food mapping", "Community reviews & ratings"],
    },
    {
        "slug": "expo-os-conrad", "name": "EXPO OS + Conrad",
        "tagline": "The operating system for the whole house.", "category": "Platform · Agents", "status": "In Build",
        "blurb": "EXPO OS is the kernel. Conrad is the master brain. Together they power every Blue Collar App.",
        "who": "Blue Collar Apps operators, power users, and platform partners.",
        "features": ["EXPO OS — unified app kernel", "Conrad — master AI assistant & founder brain",
                     "Cross-app data intelligence", "Operator command center",
                     "Platform API for partner integrations", "Agent orchestration layer"],
    },
]


@router.get("/products", response_model=list[Product])
async def list_products():
    db = get_db()
    try:
        docs = list(db["products"].find({}, {"_id": 0}))
        if docs:
            return docs
    except Exception:
        pass
    return CATALOG
