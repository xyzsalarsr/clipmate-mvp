// =============================================================
//  Clipmate MVP — everything you need to edit lives in this file
// =============================================================
window.CLIPMATE_CONFIG = {
  // Total founding spots and how many are already sold.
  // Update `spotsTaken` by hand after each Gumroad sale (or set the
  // product's "Limit quantity" to 20 on Gumroad so it can never oversell).
  totalSpots: 20,
  spotsTaken: 0,

  price: 99,

  // Your Gumroad product link(s). One product with two versions is
  // recommended; you can also use two separate products.
  // Example: "https://yourname.gumroad.com/l/clipmate-founding"
  gumroad: {
    podcast: "https://YOURNAME.gumroad.com/l/clipmate-founding",
    shorts:  "https://YOURNAME.gumroad.com/l/clipmate-founding",
  },

  // Where booking details are sent BEFORE the customer is sent to Gumroad.
  // Free option: create a form at https://formspree.io and paste its endpoint.
  // Example: "https://formspree.io/f/abcdwxyz"
  // Leave empty to skip (details are then only in the Gumroad booking ID).
  formEndpoint: "",

  // Optional "Book a call" link (Cal.com / Calendly). Leave empty to hide.
  callLink: "",

  // Shown in the footer and on the thank-you page.
  contactEmail: "hello@clipmate.example",
};
