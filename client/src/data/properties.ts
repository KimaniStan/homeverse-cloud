export interface Property {
  id: number;
  title: string;
  description: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  price: string;
  propertyType: string;
  listingType: string;
  bedrooms: number | null;
  bathrooms: string | null;
  sqft: number | null;
  yearBuilt: number | null;
  images: string[];
  features: string[];
  agentName: string;
  agentEmail: string;
  agentPhone: string;
  agentImage: string | null;
  available: boolean;
  featured: boolean;
  createdAt: Date;
}

type PropertyDraft = Omit<Property, "id" | "createdAt">;

const propertyDrafts: PropertyDraft[] = [
      {
        title: "0.099 Acre Prime Land – Baraka Road, Kitengela – KSH 15M (Near Crest of Success School)",
        description: "Exceptional 0.099 acre (0.04 hectare / approximately 4,310 sq ft) prime commercial or residential plot located on the prestigious Baraka Road in Kitengela, directly near Crest of Success School. This strategically positioned parcel is offered at KSH 15,000,000 and represents a premium investment opportunity in an increasingly developed corridor.\n\nProperty Highlights:\n• Size: 0.099 Acres (0.04 Hectare)\n• Price: KSH 15,000,000 (negotiable)\n• Location: Baraka Road, Kitengela — near Crest of Success School\n• Terrain: Level ground, well-positioned\n• Access: Direct road access with excellent visibility\n• Zoning: Mixed-use potential — residential or commercial\n\nWhy This Baraka Road Location Is Premium:\n• Educational Hub: Proximity to Crest of Success School — one of Kitengela's reputable institutions\n• Commercial Potential: Baraka Road is increasingly becoming a commercial corridor with strong business activity\n• High Visibility: Excellent road frontage for retail, offices, or institutional use\n• Community Growth: Surrounding area experiencing rapid residential and commercial development\n• Strategic Position: Central location in Kitengela with good accessibility\n• Infrastructure: Electricity and water supply readily available\n\nNearby Amenities & Landmarks:\n• Crest of Success School — directly adjacent\n• Kitengela Town Centre — short distance away\n• Shopping and commercial establishments\n• Health facilities and banking services\n• Good road network and transport accessibility\n• Growing institutional and business presence\n\nIdeal Uses:\n✔ School or educational facility expansion\n✔ Commercial retail or office space\n✔ Residential development (townhouse/apartment potential)\n✔ Institutional use (clinic, church, services)\n✔ High-return business venture\n✔ Strategic investment near school campus\n\nTitle deed available. Premium location ready for immediate development. Price is negotiable for serious investors and institutional buyers.",
        address: "Baraka Road, Near Crest of Success School, Kitengela",
        city: "Kitengela",
        state: "Kajiado County",
        zipCode: "01100",
        price: "15000000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 4310,
        yearBuilt: null,
        images: [
          "/images/kitengela-baraka-road-land/1.jpg",
          "/images/kitengela-baraka-road-land/2.jpg",
          "/images/kitengela-baraka-road-land/3.jpg",
          "/images/kitengela-baraka-road-land/4.jpg",
          "/images/kitengela-baraka-road-land/5.jpg",
        ],
        features: ["0.099 Acre", "KSH 15M", "Baraka Road Location", "Near School", "Title Deed Ready", "Commercial Potential", "Residential Potential", "Good Road Access", "Electricity Available", "Water Available", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
      {
        title: "0.45 Acre Estate Subdivision – Kitengela – KSH 2.5M Per Plot (20 Plots Available)",
        description: "Fantastic opportunity to invest in a large-scale 0.45 acre (approximately 19,580 sq ft) estate subdivision in Kitengela. This estate has been subdivided into 20 individual plots, each offered at the exceptional price of KSH 2,500,000 per plot — making it one of the most affordable and accessible property investments in the region.\n\nProperty Highlights:\n• Total Estate Size: 0.45 Acres\n• Plot Size: Approximately 980 sq ft per plot\n• Total Plots Available: 20 plots\n• Price Per Plot: KSH 2,500,000 (negotiable)\n• Location: Kitengela — Kajiado County\n• Terrain: Level ground, perfect for residential construction\n• Infrastructure: Electricity and water accessible in the area\n\nWhy This Estate Subdivision Is Outstanding:\n• Unbeatable Value: KSH 2.5M per plot is exceptionally affordable for quality land in Kitengela\n• Bulk Opportunity: Purchase multiple plots together at even more attractive rates\n• Investor-Friendly: Perfect for property developers and bulk investors\n• First-Time Buyers: Accessible price point for young professionals and families\n• Strong Demand: Estate subdivisions with multiple plots show rapid sellout rates\n• Flexible Terms: Individual plots or bulk packages available\n\nEstate Features & Benefits:\n• Well-surveyed and clearly demarcated plots\n• Level terrain ideal for uniform residential development\n• Community access roads within the estate\n• Planned residential estate with growing infrastructure\n• Good visibility from main road\n• Secure location with active community development\n\nNearby Amenities:\n• Kitengela Town Centre — close proximity\n• Shopping centres and commercial establishments\n• Schools, health facilities, and banking services\n• Good road network with transport access\n• Electricity and water supply connections available\n• Growing residential developments nearby\n\nIdeal For:\n✔ First-time homebuyers seeking affordable land\n✔ Real estate developers and investors\n✔ Portfolio expansion with multiple plots\n✔ Build-to-rent rental income strategy\n✔ Long-term capital appreciation\n✔ Family residential projects\n\nTitle deeds available for all plots. Ready for immediate transfer. Prices negotiable for bulk purchases. Don't miss this exceptional estate opportunity!",
        address: "Kitengela Estate Subdivision",
        city: "Kitengela",
        state: "Kajiado County",
        zipCode: "01100",
        price: "2500000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 9790,
        yearBuilt: null,
        images: [
          "/images/kitengela-estate-land/1.jpg",
          "/images/kitengela-estate-land/2.jpg",
          "/images/kitengela-estate-land/3.jpg",
        ],
        features: ["0.45 Acres", "KSH 2.5M Per Plot", "20 Plots Available", "Estate Subdivision", "Level Ground", "Title Deed Ready", "Kitengela Location", "Good Road Access", "Most Affordable", "Bulk Purchase Discount", "Investor Friendly", "Electricity Available", "Water Available", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
      {
        title: "1/8 Acre Residential Plot – Kitengela Suburbs – KSH 3.5M",
        description: "Exceptional 1/8 acre (approximately 544 sq ft) residential plot available in the prime Kitengela suburbs area. This well-positioned plot is offered at KSH 3,500,000 and is ideally suited for homebuilders, investors, or anyone seeking quality residential land in one of Kenya's fastest-growing areas.\n\nProperty Highlights:\n• Size: 1/8 Acre (approximately 544 sq ft)\n• Price: KSH 3,500,000 (negotiable)\n• Location: Kitengela Suburbs — Kajiado County\n• Terrain: Level ground, ideal for construction\n• Access: Direct access with good road connectivity\n• Documentation: Title deed ready for immediate transfer\n\nWhy This Kitengela Plot Stands Out:\n• Premium Location: Located in a well-established residential area with active community development\n• Infrastructure Ready: Electricity and water connections accessible in the vicinity\n• Appreciation Potential: Kitengela suburbs land values appreciate steadily at 10-15% annually\n• Affordable Living: Offers the best value for residential property near Nairobi\n• Community Amenities: Nearby shopping centres, schools, and health facilities\n• Secure Investment: Located in an area with active property development and growing demand\n\nNearby Infrastructure & Services:\n• Kitengela Town Centre — short distance away\n• Primary and secondary schools within reach\n• Health clinics and medical facilities available\n• Shopping centres and retail outlets\n• Good road network with regular public transport\n• Reliable electricity and water supply\n\nIdeal For:\n✔ Building your dream residential home\n✔ Investment for rental income generation\n✔ Long-term capital appreciation strategy\n✔ First-time property owner or young professional\n✔ Affordable housing solution near Nairobi\n\nTitle deed available. Ready for immediate handover. Price is negotiable for serious buyers.",
        address: "Kitengela Suburbs",
        city: "Kitengela",
        state: "Kajiado County",
        zipCode: "01100",
        price: "3500000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 5445,
        yearBuilt: null,
        images: [
          "/images/kitengela-suburbs-land-b/1.jpg",
          "/images/kitengela-suburbs-land-b/2.jpg",
          "/images/kitengela-suburbs-land-b/3.jpg",
        ],
        features: ["1/8 Acre", "KSH 3.5M", "Residential Zoning", "Level Ground", "Title Deed Ready", "Kitengela Suburbs", "Good Road Access", "Affordable Price", "Investment Opportunity", "Rental Income Potential", "Electricity Available", "Water Available", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
      {
        title: "1/8 Acre Residential Plots – Kitengela Suburbs – KSH 3M (4 Plots Available)",
        description: "Excellent opportunity to acquire 1/8 acre (approximately 544 sq ft) residential plots in the rapidly developing Kitengela suburbs. Four plots are currently available at KSH 3,000,000 each — ALL NEGOTIABLE. This is an ideal investment for first-time homebuyers, developers, or investors seeking affordable property in a high-growth corridor.\n\nProperty Highlights:\n• Size: 1/8 Acre per plot (approximately 544 sq ft)\n• Price: KSH 3,000,000 per plot (negotiable)\n• Availability: 4 plots remaining\n• Location: Kitengela Suburbs — Kajiado County\n• Terrain: Level, ideal for residential construction\n• Access: Good road access with clear boundaries\n\nWhy Kitengela Suburbs Is Perfect for Residential Investment:\n• Affordable Entry Point: Kitengela suburbs offer the best land prices in the greater Nairobi region\n• Rapid Development: The suburbs are experiencing explosive growth with new estates and infrastructure projects\n• First-Time Buyers: Ideal size and price point for young professionals and families entering property ownership\n• Rental Income: Strong rental demand in growing residential areas — tenants easily secured\n• Appreciation: Land values in Kitengela have consistently appreciated 10-15% annually\n• Community Growth: Shopping centres, schools, and health facilities rapidly expanding\n\nNearby Infrastructure & Amenities:\n• Kitengela Town Centre — 5-10 minutes away\n• Primary and secondary schools in the area\n• Health clinics and health centres\n• Shopping centres and market facilities\n• Good road network with regular transport\n• Electricity and water supply accessible\n\nIdeal Uses:\n✔ Build your own residential home\n✔ Rent out completed units for steady income\n✔ Hold for long-term capital appreciation\n✔ Combine multiple plots for larger development\n✔ First-time property investment\n\nTitle deeds available. All 4 plots can be purchased individually or as a group. Price is negotiable for serious buyers. Low downpayment options may be available.",
        address: "Kitengela Suburbs",
        city: "Kitengela",
        state: "Kajiado County",
        zipCode: "01100",
        price: "3000000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 5445,
        yearBuilt: null,
        images: [
          "/images/kitengela-suburbs-land/1.jpg",
          "/images/kitengela-suburbs-land/2.jpg",
          "/images/kitengela-suburbs-land/3.jpg",
          "/images/kitengela-suburbs-land/4.jpg",
        ],
        features: ["1/8 Acre", "KSH 3M Per Plot", "4 Plots Available", "Residential Zoning", "Level Ground", "Title Deed Ready", "Kitengela Suburbs", "Good Road Access", "Affordable Price", "First-Time Buyer Friendly", "Rental Income Potential", "Electricity Available", "Water Available", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
      {
        title: "1/4 Acre Prime Commercial Land – Kitengela Town – 15M",
        description: "Exceptional 1/4 acre (0.0625 hectares) commercial plot strategically located in the heart of Kitengela Town — one of Kenya's fastest-growing urban centres. This prime parcel is ideally positioned for high-rise residential or mixed-use commercial development with strong income-generating potential.\n\nProperty Highlights:\n• Size: 0.25 Acres (approximately 1,089 sq ft)\n• Price: KSH 15,000,000 (negotiable)\n• Location: Kitengela Town — Kajiado County\n• Zoning: Commercial — ideal for high-rise buildings\n• Terrain: Level, well-positioned for multi-storey development\n• Access: Direct access to main road with excellent visibility\n\nWhy Kitengela Town Is a Premium Investment:\n• Rapid Urbanization: Kitengela is one of Kenya's fastest-growing towns with unprecedented development momentum\n• Commercial Hub: The town is transforming into a major commercial centre serving the wider Kajiado region\n• High-Rise Demand: Strong demand for multi-storey residential and commercial buildings — ideal for apartments, offices, and shopping centres\n• Population Growth: Rapid residential expansion creating massive demand for rental units and commercial spaces\n• Accessibility: Strategic location along the Nairobi–Kajiado–Tanzania highway corridor\n• Infrastructure: Modern utilities (electricity, water) available; good road network\n\nNearby Amenities & Services:\n• Kitengela Town Centre — vibrant market and commercial district\n• Nairobi National Park — major tourist attraction nearby\n• Good schools and healthcare facilities in the area\n• Banking and financial services readily available\n• Growing residential estates and suburban developments\n\nIdeal Uses:\n✔ High-rise residential apartment block (8-12 stories feasible)\n✔ Mixed-use commercial development (shops + apartments)\n✔ Office tower or commercial plaza\n✔ Hospitality venture or hotel development\n✔ Investment for long-term capital appreciation\n\nTitle deed available. Strategic location perfect for developers seeking high-return projects. Price is negotiable for serious investors.",
        address: "Kitengela Town Centre",
        city: "Kitengela",
        state: "Kajiado County",
        zipCode: "01100",
        price: "15000000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 10890,
        yearBuilt: null,
        images: [
          "/images/kitengela-land/1.jpg",
          "/images/kitengela-land/2.jpg",
          "/images/kitengela-land/3.jpg",
        ],
        features: ["1/4 Acre", "KSH 15M", "High-Rise Ready", "Commercial Zoning", "Level Ground", "Title Deed Ready", "Town Centre Location", "Kitengela Town", "Good Road Access", "Electricity Available", "Water Available", "Apartment Block Potential", "Mixed-Use Development", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
      {
        title: "10 Acres in Kariunga, Nanyuki – 1.2M Per Acre",
        description: "Breathtaking 10-acre parcel of land nestled in the serene Kariunga area of Nanyuki, with sweeping views of the iconic Mount Kenya massif. This is a rare opportunity to own a piece of Kenya's most picturesque and fast-growing highland region at a highly competitive price of KSH 1.2 Million per acre — ALL NEGOTIABLE.\n\nProperty Highlights:\n• Size: 10 Acres (individual acres available for separate purchase)\n• Price: KSH 1,200,000 per acre (negotiable)\n• Location: Kariunga, Nanyuki — Laikipia County\n• Topography: Flat to gently sloping — ideal for construction and farming\n• Soil: Rich, fertile red soil — excellent for agriculture and horticulture\n• Climate: Cool, temperate highland climate — perfect for year-round farming and comfortable living\n\nWhy Kariunga, Nanyuki?\n• Scenic Beauty: Unobstructed views of Mount Kenya — Kenya's highest peak and a UNESCO World Heritage Site\n• Tourism Hub: Nanyuki is one of Kenya's top tourist destinations — land values continue to appreciate steadily\n• Agricultural Goldmine: The fertile Laikipia soils are ideal for horticulture, floriculture, dairy farming, and organic produce\n• Equine & Ranching: The area is renowned for horse ranching and premium game conservancies — ideal for eco-tourism development\n• Strategic Location: Just off the Nanyuki–Timau highway, with good road access\n• Growing Town: Nanyuki town is expanding rapidly — proximity to Nanyuki Airstrip and Equator makes this a prime investment zone\n\nNearby Amenities:\n• Nanyuki Town Centre — 15 to 20 minutes drive\n• Nanyuki Teaching & Referral Hospital\n• Equator line (major tourist landmark)\n• Nanyuki Airstrip — domestic flights to Nairobi and other destinations\n• Top schools: Nanyuki Primary, Nanyuki School, and Ol Pejeta Conservancy corridor\n\nIdeal Uses:\n✔ Luxury eco-lodge or boutique hotel\n✔ Dairy or horticulture farm\n✔ Residential estate development\n✔ Weekend retreat or holiday home\n✔ Long-term land banking investment\n\nTitle deed available. Price is negotiable. Call us today to arrange a site visit.",
        address: "Kariunga, Nanyuki",
        city: "Nanyuki",
        state: "Laikipia County",
        zipCode: "10400",
        price: "12000000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 435600,
        yearBuilt: null,
        images: [
          "/images/kariunga-land/1.jpg",
          "/images/kariunga-land/2.jpg",
          "/images/kariunga-land/3.jpg",
          "/images/kariunga-land/4.jpg",
          "/images/kariunga-land/5.jpg",
        ],
        features: ["10 Acres", "KSH 1.2M Per Acre", "Mount Kenya Views", "Fertile Red Soil", "Rich Agricultural Land", "Cool Highland Climate", "Title Deed Ready", "Near Nanyuki Town", "Near Nanyuki Airstrip", "Tourism Zone", "Horticulture Potential", "Dairy Farming Ideal", "Eco-Lodge Potential", "Good Road Access", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
      {
        title: "2 Acres in Maimahiu, Rift Valley – 6M Per Acre",
        description: "Spectacular 2-acre piece of land situated in Maimahiu, one of the most strategically positioned and visually stunning locations in the Rift Valley. Offered at KSH 6 Million per acre — ALL NEGOTIABLE — this property presents an exceptional investment opportunity in a rapidly developing corridor.\n\nProperty Highlights:\n• Size: 2 Acres\n• Price: KSH 6,000,000 per acre (total KSH 12M — negotiable)\n• Location: Maimahiu, Rift Valley — Narok/Nakuru County border\n• Terrain: Scenic Rift Valley escarpment views, open land\n• Access: Direct road access off the Nairobi–Naivasha highway corridor\n\nWhy Maimahiu Is a Smart Investment:\n• Gateway to the Rift Valley: Maimahiu sits at the dramatic edge of the Great Rift Valley escarpment — one of the most photographed landscapes in the world\n• Tourism & Hospitality Goldmine: The Rift Valley viewpoint attracts thousands of visitors annually — perfect for a lodge, camp, or viewpoint resort development\n• Growing Corridor: The Nairobi–Nakuru–Kisumu highway passes through the region, making it a high-traffic, high-value zone\n• Agricultural Potential: The area supports livestock farming, game ranching, and diversified agriculture\n• Proximity to Naivasha: Lake Naivasha, Hell's Gate National Park, and Ol Karia Geothermal are all within easy reach — tourism demand is booming\n• Land Banking: With infrastructure investment accelerating in the Rift Valley, land values here are projected to appreciate significantly\n\nNearby Attractions & Amenities:\n• Hell's Gate National Park — wildlife and geothermal features\n• Lake Naivasha — freshwater lake, boating, birdwatching\n• Ol Karia Geothermal — major employment hub\n• Mai Mahiu town — local market, schools, health facilities\n• Nairobi is approximately 80km away — under 1.5 hours by road\n\nIdeal Uses:\n✔ Tourism lodge or tented camp with Rift Valley views\n✔ Game ranch or conservancy\n✔ Weekend getaway home\n✔ Livestock or mixed farming\n✔ Long-term investment / land banking\n\nTitle deed available. Viewing available on request. Price is negotiable.",
        address: "Maimahiu, Rift Valley",
        city: "Maimahiu",
        state: "Nakuru County",
        zipCode: "20117",
        price: "12000000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 87120,
        yearBuilt: null,
        images: [
          "/images/maimahiu-land/1.jpg",
          "/images/maimahiu-land/2.jpg",
          "/images/maimahiu-land/3.jpg",
          "/images/maimahiu-land/4.jpg",
        ],
        features: ["2 Acres", "KSH 6M Per Acre", "Rift Valley Escarpment Views", "Title Deed Ready", "Near Naivasha", "Near Hell's Gate National Park", "Tourism Development Potential", "Good Road Access", "Nairobi–Nakuru Highway", "Agricultural Land", "Game Ranch Potential", "Lodge Development Ideal", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
      {
        title: "3 Acres in Rangau, Rongai – 7M Per Acre",
        description: "Prime 3-acre land parcel located in Rangau, directly behind Nazarene University in Rongai — one of Nairobi's fastest-growing residential and commercial corridors. Available at KSH 7 Million per acre — ALL NEGOTIABLE — this is an outstanding opportunity for a strategic development or long-term investment.\n\nProperty Highlights:\n• Size: 3 Acres\n• Price: KSH 7,000,000 per acre (total KSH 21M — negotiable)\n• Location: Rangau, behind Nazarene University, Rongai\n• Terrain: Level to gently rolling, ideal for construction\n• Access: Good murram road access with potential for tarmacking\n\nWhy Rangau, Rongai Is an Exceptional Investment:\n• Prime Positioning: Situated directly behind Nazarene University — land adjacent to universities consistently commands premium value due to student housing and commercial demand\n• Rapid Urbanization: Rongai is one of Nairobi's most active growth corridors, with property values rising sharply year on year\n• Strong Rental Demand: Proximity to Nazarene University means consistent demand for rental units, hostels, bedsitters, and commercial spaces\n• Infrastructure Growth: Ongoing road improvements and utility connections are transforming Rongai into a fully serviced suburb\n• Connectivity: Rongai is well-connected to Nairobi CBD via Magadi Road and the Southern Bypass — commuter-friendly location\n• Utilities: Electricity and water infrastructure available in the area\n\nNearby Amenities & Landmarks:\n• Nazarene University — a growing private university attracting students from across Kenya and the region\n• Rongai Town — market, banks, supermarkets, hospitals, all within minutes\n• Southern Bypass — quick link to Kikuyu, Westlands, and Nairobi CBD\n• Rongai's numerous schools, churches, and health clinics\n• Multiple housing estates and ongoing residential developments\n\nIdeal Uses:\n✔ Student hostels or rental apartments (high demand next to university)\n✔ Commercial development — shops, offices, hospitality\n✔ Gated residential estate\n✔ Institutional use — school, church, hospital\n✔ Long-term land investment in a fast-appreciating corridor\n\nTitle deed available. Site visits welcome. Price is negotiable — serious buyers only.",
        address: "Rangau, Behind Nazarene University, Rongai",
        city: "Rongai",
        state: "Kajiado County",
        zipCode: "01100",
        price: "21000000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 130680,
        yearBuilt: null,
        images: [
          "/images/rongai-land/1.jpg",
          "/images/rongai-land/2.jpg",
          "/images/rongai-land/3.jpg",
          "/images/rongai-land/4.jpg",
          "/images/rongai-land/5.jpg",
          "/images/rongai-land/6.jpg",
        ],
        features: ["3 Acres", "KSH 7M Per Acre", "Behind Nazarene University", "Student Hostel Potential", "Near Rongai Town", "Near Southern Bypass", "Rapid Urbanization Zone", "High Rental Demand", "Electricity Available", "Water Available", "Good Road Access", "Residential Development", "Commercial Development", "Title Deed Ready", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
      {
        title: "Prime Residential Haven: Where Luxury Meets Convenience",
        description: "Discover the perfect canvas for your dream home in one of Kenya's most sought-after locales. This plot sits within a gated community offering professional security, giving you and your family complete peace of mind.\n\nKey Property Details:\n• Size: Slightly larger than a Quarter Acre — generous space for your dream home\n• Location: Membley Estate, Ruiru — within a well-managed gated community\n• Security: Professional 24/7 security provided within the community\n• Utilities: Water and electricity already connected and available on-site\n• Access: Direct road access to the property, with the Eastern Bypass just minutes away\n\nLifestyle & Amenities:\n• Education: Several reputable private schools located within close proximity\n• Recreation: Enjoy weekends at the nearby Ruiru or Kiambu Golf Clubs\n• Environment: Serene, green surroundings ideal for family living\n• Commute: Effortless access to Nairobi CBD via the Eastern Bypass\n\nThis is more than a plot — it's a lifestyle investment in one of Kenya's fastest-growing residential corridors. Title deed ready for immediate transfer.",
        address: "Membley Estate, Ruiru",
        city: "Kiambu",
        state: "Kiambu County",
        zipCode: "00232",
        price: "18000000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 11500,
        yearBuilt: null,
        images: [
          "/images/membley-land/1.jpg",
          "/images/membley-land/2.jpg",
          "/images/membley-land/3.jpg",
          "/images/membley-land/4.jpg",
          "/images/membley-land/5.jpg",
          "/images/membley-land/6.jpg",
          "/images/membley-land/7.jpg",
          "/images/membley-land/8.jpg",
          "/images/membley-land/9.jpg",
          "/images/membley-land/10.jpg",
          "/images/membley-land/11.jpg",
          "/images/membley-land/12.jpg",
          "/images/membley-land/13.jpg",
        ],
        features: ["Title Deed Ready", "Gated Community", "Professional Security", "Water Connected", "Electricity Connected", "Road Access", "Near Bypass", "Near Private Schools", "Near Golf Clubs", "Serene Environment", "Slightly Over Quarter Acre", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
      {
        title: "Prime 0.5 Acre Development Site – Mirema",
        description: "This is a rare, high-potential half-acre parcel situated in one of Nairobi's fastest-growing residential and commercial corridors. Strategically located directly behind Quickmart Mirema, just 2 minutes from Thika Superhighway, this plot is perfectly suited for a high-density apartment complex, a mixed-use commercial block, or a premium institutional development.\n\nWhy This Site is Ideal for Commercial Development:\n• Apartment Development: Mirema boasts one of the highest occupancy rates for 1 and 2-bedroom apartments in Nairobi — guaranteed rental demand\n• Mixed-Use Potential: The high-density zoning allows for multi-story residential and commercial projects (Subject to NCC approvals)\n• Rectangular Plot: Ideal shape for maximizing buildable space and efficient floor plans\n• Level Ground: Stable red soil significantly reduces excavation and foundation costs\n\nKey Property Details:\n• Size: 0.5 Acre (21,780 sq ft)\n• Topography: Level ground with stable red soil\n• Utilities: Ready for immediate connection to the main sewer line, 3-phase electricity, and Nairobi Water\n\nSocial Amenities & Connectivity:\n• Shopping: A stone's throw from Quickmart Mirema; minutes to Thika Road Mall (TRM) and Garden City Mall\n• Healthcare: Close to multiple hospitals and clinics along Thika Road\n• Education: Near USIU-Africa, PAC University, and top-tier international schools\n• Transport: 2 minutes from Thika Superhighway; quick access to Northern Bypass\n• Security: Well-lit, active neighborhood with 24/7 security presence from surrounding commercial anchors\n\nInvestment Returns:\n• Capital Appreciation: Properties near major retail anchors like Quickmart have shown 15-20% year-on-year value increase\n• High Rental Yields: Strong demand for apartments in this corridor ensures consistent returns\n• Clean Documentation: Freehold/Leasehold Title Deed ready for due diligence and immediate transfer",
        address: "Behind Quickmart Mirema, Off Thika Superhighway",
        city: "Nairobi",
        state: "Nairobi County",
        zipCode: "00100",
        price: "70000000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 21780,
        yearBuilt: null,
        images: [
          "/images/mirema-land/1.jpg",
          "/images/mirema-land/2.jpg",
          "/images/mirema-land/3.jpg",
          "/images/mirema-land/4.jpg",
          "/images/mirema-land/5.jpg",
          "/images/mirema-land/6.jpg",
          "/images/mirema-land/7.jpg",
          "/images/mirema-land/8.jpg",
          "/images/mirema-land/9.jpg",
          "/images/mirema-land/10.jpg",
          "/images/mirema-land/11.jpg",
          "/images/mirema-land/12.jpg",
          "/images/mirema-land/13.jpg",
          "/images/mirema-land/14.jpg",
          "/images/mirema-land/15.jpg",
          "/images/mirema-land/16.jpg",
          "/images/mirema-land/17.jpg",
        ],
        features: ["Ideal for Apartments", "Commercial Development Zone", "Title Deed Ready", "Near Thika Superhighway", "High-Density Zone", "Level Ground", "Near Quickmart", "Near TRM Mall", "Near Garden City Mall", "Near Hospitals", "Near USIU-Africa", "3-Phase Electricity Ready", "Main Sewer Line Access", "Half Acre", "Rectangular Plot", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
      {
        title: "Exclusive 5-Acre Prime Land – Garden Estate, Ridgeways",
        description: "An extraordinary opportunity to acquire 5 acres of prime land in one of Nairobi's most prestigious and sought-after neighborhoods. Situated in Garden Estate near Ridgeways Sub Station, this expansive parcel is ideal for a large-scale luxury residential development, an institutional campus, a high-end mixed-use project, or a premium gated community.\n\nWhy This Location is Exceptional:\nGarden Estate and Ridgeways sit at the intersection of Nairobi's most exclusive suburbs — bordered by Muthaiga, Runda, and the leafy Kiambu Road corridor. This is a neighborhood defined by prestige, privacy, and proximity to everything that matters.\n\nWorld-Class Golf & Recreation:\n• Muthaiga Golf Club — One of East Africa's most prestigious private golf clubs, just minutes away\n• Windsor Golf Hotel & Country Club — A premier 18-hole championship course and luxury resort, practically next door\n• Karura Forest — 1,041 hectares of pristine urban forest with nature trails, waterfalls, and cycling paths\n• Safari Park Hotel — Renowned hospitality and events venue nearby\n\nTop-Tier International Schools:\n• International School of Kenya (ISK) — One of Africa's leading international schools\n• Braeburn Garden Estate School — International curriculum right in the neighborhood\n• Potterhouse School — Highly regarded institution in Ridgeways\n• SABIS International School — Reputable education provider nearby\n\nShopping & Lifestyle:\n• Garden City Mall — Major lifestyle and shopping destination minutes away\n• Ridgeways Mall & Ciata Mall — Local retail and dining hubs along Kiambu Road\n• Thika Road Mall (TRM) — Easily accessible via Thika Road\n• Village Market — Upscale shopping center in nearby Gigiri\n\nHealthcare:\n• Aga Khan University Hospital — World-class healthcare facility nearby\n• Nairobi Hospital — Major medical center accessible within minutes\n• Multiple specialist clinics along Kiambu Road\n\nConnectivity & Access:\n• Direct access via Kiambu Road and Thika Superhighway\n• Close to Northern Bypass for cross-city connectivity\n• Near UN offices in Gigiri — attracts expatriate and diplomatic community\n• Minutes from Nairobi CBD\n\nInvestment Highlights:\n• 5 Acres of contiguous land — rare find in this prime corridor\n• Surrounded by high-value properties in Muthaiga, Runda, and Ridgeways\n• Strong capital appreciation driven by limited land supply in this area\n• Title deed ready for due diligence and immediate transfer",
        address: "Garden Estate, Ridgeways",
        city: "Nairobi",
        state: "Nairobi County",
        zipCode: "00100",
        price: "1300000000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 217800,
        yearBuilt: null,
        images: [
          "/images/garden-estate-land/1.jpg",
        ],
        features: ["5 Acres", "Title Deed Ready", "Near Muthaiga Golf Club", "Near Windsor Golf Club", "Near Karura Forest", "Near International Schools", "Near Garden City Mall", "Near Aga Khan Hospital", "Near UN Offices", "Kiambu Road Access", "Near Thika Superhighway", "Prime Residential Zone", "Near Safari Park Hotel", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
      {
        title: "Freehold Residential Plots – Gaitumbi, Muthiga (2 Adjacent Plots)",
        description: "Two adjacent freehold properties available for purchase in the growing Gaitumbi area of Muthiga, located next to PCEA Gaitumbi Church. Each plot comes with its own independent title deed and is ideal for erecting residential units in an area experiencing rapid development.\n\nAvailability: 2 adjacent plots available — buy one or both!\n• Price: KSH 19,000,000 per plot (slightly negotiable)\n• Each plot: 0.082 Hectares (approximately 0.2 Acres)\n• Each with separate Freehold Title Deed\n\nKey Property Details:\n• Ownership: Freehold with independent Title Deed per plot\n• Zoning: Suitable for residential development — ideal for building residential units\n• Buy both plots together for a larger combined development\n\nUtilities & Infrastructure:\n• Water: County water project with 24/7 supply, plus county council water connection\n• Electricity: Connected and available on-site\n• Roads: Good existing road network with an upcoming county tarmacking project that will significantly boost property value\n\nNeighborhood & Security:\n• Adjacent to PCEA Gaitumbi Church\n• A police station is coming up next to the property — added security for the area\n• Growing residential neighborhood with strong demand for housing\n\nWhy Invest Here:\n• The upcoming tarmacking project by the county will dramatically improve accessibility and drive up property values\n• Growing demand for residential units in the Muthiga/Gaitumbi corridor\n• Freehold ownership provides maximum security of tenure",
        address: "Gaitumbi, Muthiga (Adjacent to PCEA Gaitumbi Church)",
        city: "Kiambu",
        state: "Kiambu County",
        zipCode: "00900",
        price: "19000000",
        propertyType: "land",
        listingType: "sale",
        bedrooms: 0,
        bathrooms: "0",
        sqft: 8826,
        yearBuilt: null,
        images: [
          "/images/gaitumbi-land/1.jpg",
          "/images/gaitumbi-land/2.jpg",
          "/images/gaitumbi-land/3.jpg",
          "/images/gaitumbi-land/4.jpg",
          "/images/gaitumbi-land/5.jpg",
          "/images/gaitumbi-land/6.jpg",
          "/images/gaitumbi-land/7.jpg",
        ],
        features: ["2 Adjacent Plots Available", "KSH 19M Per Plot", "Freehold Title Deed Each", "County Water 24/7", "Electricity Connected", "Upcoming Tarmac Road", "Near PCEA Church", "Police Station Nearby", "Residential Zoning", "Good Road Network", "Price Negotiable"],
        agentName: "Home Verse Estates",
        agentEmail: "info@homeverse.co.ke",
        agentPhone: "+254 745 018 144",
        agentImage: null,
        featured: true,
        available: true,
      },
];

export const properties: Property[] = propertyDrafts.map((property, index) => ({
  ...property,
  id: index + 1,
  createdAt: new Date("2026-01-01T00:00:00.000Z"),
}));

export function getProperties(filters: {
    listingType?: string;
    propertyType?: string;
    minPrice?: number;
    maxPrice?: number;
    city?: string;
    featured?: boolean;
  } = {}): Property[] {
  const normalizedCity = filters.city?.trim().toLowerCase();
  return properties.filter((property) => {
    if (!property.available) return false;
    if (filters.listingType && property.listingType !== filters.listingType) return false;
    if (filters.propertyType && property.propertyType !== filters.propertyType) return false;
    if (filters.featured !== undefined && property.featured !== filters.featured) return false;
    if (filters.minPrice !== undefined && Number(property.price) < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && Number(property.price) > filters.maxPrice) return false;
    if (normalizedCity && !`${property.city} ${property.zipCode}`.toLowerCase().includes(normalizedCity)) return false;
    return true;
  });
}

export function getProperty(id: number): Property | undefined {
  return properties.find((property) => property.id === id);
}

export const siteStats = {
  propertiesSold: properties.filter((property) => property.listingType === "sale").length,
  happyClients: "850+",
  managedProperties: properties.filter((property) => property.listingType === "rent").length,
  yearsExperience: "15+",
};
