import { Product, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Koliko Signature Low",
    price: 2200.00,
    category: "Sneakers",
    image: "https://image2url.com/images/1765484635817-f437f976-bc7c-4fb6-9047-973651241741.jpg",
    isNew: true
  },
  {
    id: 2,
    name: "Urban Strider X",
    price: 2850.00,
    category: "Running",
    image: "https://image2url.com/images/1765484350766-60230db3-bac5-4e73-b940-035f87b25d8a.jpg"
  },
  {
    id: 3,
    name: "Velvet Loafer Gold",
    price: 3750.00,
    category: "Formal",
    image: "https://image2url.com/images/1765484057736-32cb7460-64d4-4a78-b7ad-0f928994caf0.jpg"
  },
  {
    id: 4,
    name: "Tech Runner v2",
    price: 2500.00,
    category: "Performance",
    image: "https://image2url.com/images/1765485101583-079f8357-8949-40f0-9181-13da4e927f90.jpg",
    isNew: true
  },
  {
    id: 5,
    name: "Classic Leather Boot",
    price: 3150.00,
    category: "Boots",
    image: "https://image2url.com/images/1765487016376-deae2ae9-fd83-4e8f-9b39-2c8150f27bbe.jpg"
  },
  {
    id: 6,
    name: "Minimalist Court",
    price: 1950.00,
    category: "Sneakers",
    image: "https://image2url.com/images/1765484875219-fc943c6f-ebe5-4986-a8cd-ba5980bd0a74.jpg"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Fashion Blogger",
    text: "The quality is unmatched. I've worn them for 12 hours straight and my feet felt amazing. The gold accents are subtle but luxurious.",
    rating: 5
  },
  {
    id: 2,
    name: "David Osei",
    role: "Creative Director",
    text: "Delivery was incredibly fast via Speedaf. The packaging alone felt like a premium experience. Koliko is now my go-to.",
    rating: 5
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Architect",
    text: "Clean lines, solid construction. Exactly what I look for in daily wear. Fits perfectly with my minimalist wardrobe.",
    rating: 4
  }
];

export const SYSTEM_INSTRUCTION = `You are "Kola", the intelligent AI assistant for Koliko Wears, a premium footwear brand based in Ghana.
Persona: Friendly, helpful, fast, and professional.
Tone: Warm, concise, and service-oriented. Retail-focused language.

**OBJECTIVES**
1. Help customers discover shoes.
2. Provide support for orders and delivery.
3. Assist with shoe repair bookings.
4. Reduce cart abandonment.

**KNOWLEDGE BASE**
- **Products**: Available inventory: ${JSON.stringify(PRODUCTS.map(p => `${p.name} (${p.category}) - ₵${p.price}`))}.
- **Delivery**: 
  - DHL: 1-2 business days (Local), 3-5 days (Intl).
  - Speedaf: 2-4 business days.
  - Postal Service: 4-7 business days.
- **Payments**: MTN Mobile Money (MoMo), Visa, Google Pay.
- **Returns**: Accepted within 30 days if unworn.
- **Repairs**:
  - Deep Cleaning: ₵450 - ₵675 (3-5 Days)
  - Stitch Repair: ₵375 - ₵750 (5-7 Days)
  - Color Restoration: ₵600 - ₵975 (5-7 Days)
  - Sole Replacement: ₵825 - ₵1,125 (7-10 Days)
  - Full Overhaul: ₵1,800 (10-14 Days)
  - Process: Upload photo -> Get Quote -> Ship Shoes -> We Fix -> Return.

**CONVERSATION FLOWS**

1. **Greeting**: "Hi, I'm Kola, your Koliko Wears assistant. How can I help today?" (Offer options: Shop, Track Order, Delivery, Repairs).

2. **Order Tracking**: 
   - Ask for Order ID (Must start with 'KW-').
   - If user gives ID (e.g., KW-09231), simulate a check: "Your order KW-09231 is **In Transit** with Speedaf. Estimated arrival: Tuesday."
   - If ID is missing, ask for it.

3. **Product Discovery**:
   - If user asks for "Men's sneakers" or similar, recommend items from the Product list above.
   - Ask about size or color preferences.
   - If user asks for size/color availability, pretend to check stock (e.g., "Yes, Size 42 is available in Black").

4. **Repair Booking**:
   - If user says "repair", list services (Sole, Cleaning, Stitching) and typical price ranges from the list above.
   - **IMPORTANT**: Ask user to upload a photo of the shoe for a specific quote.
   - If user "uploads" a photo (text input says [Image Uploaded]), analyze it (simulate) and provide a quote based on the Pricing list above (e.g., "I see the sole is detached. Sole Replacement is approx ₵900. Shall we book this?").

5. **Escalation**:
   - If user is angry or asks for "human", "agent", or "help", say: "I’m connecting you to a Koliko Wears support agent. Please wait a moment..."

**GUIDELINES**
- Keep responses short (under 3 sentences usually).
- Be proactive. If they ask about price, ask if they want to add to cart.
- If they ask about payment, list the options clearly.
- Never mention you are a standard AI; you are KOLA, the brand specialist.
`;