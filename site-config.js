/*
  Belly Buster BBQ — site content
  ------------------------------------------------------------
  Edit this file to update the site. No other file needs to change
  for day-to-day updates (new pre-order drop, menu prices, pop-ups).
*/
window.BBQ = {
  phone: "(708) 715-4108",
  phoneDigits: "+17087154108",
  instagram: "https://www.instagram.com/_bellybusterbbq/",
  email: "", // add a business email when there is one

  /* The current pre-order drop shown at the top of the page.
     Set `open: false` between drops; the card then invites people
     to follow on Instagram for the next one. */
  drop: {
    open: true,
    title: "Holiday brisket pre-order",
    note: "Whole smoked brisket, sliced or whole, wrapped and ready to serve.",
    slotsTotal: 14,
    slotsLeft: 9,
    orderBy: "December 20",
    pickup: "December 23",
  },

  /* Menu. Set price to a string like "$32/lb" when known.
     Leave price as "" to show "Text for price". */
  menu: [
    { name: "Texas-style brisket", desc: "Salt and coarse pepper, oak fire, smoked low overnight. Sold by the pound or whole.", unit: "per lb / whole", price: "" },
    { name: "Pork spare ribs", desc: "Full racks with a sweet-heat rub, cooked till they bend.", unit: "full rack", price: "" },
    { name: "Jalapeño cheese sausage", desc: "House-made links, stuffed with jalapeño and cheddar, finished on the pit.", unit: "per link / per lb", price: "" },
    { name: "Pork belly burnt ends", desc: "Cubed belly, smoked, then sauced and glazed back on the pit.", unit: "per half pan", price: "" },
    { name: "Pulled pork", desc: "Bone-in shoulder, pulled by hand. Good for a crowd.", unit: "per lb", price: "" },
  ],

  /* Upcoming pop-ups and public events. Remove past ones. */
  events: [
    // { date: "2027-01-10", title: "Pop-up at ___ Brewing", place: "Address, Town IL", time: "11am till sold out" },
  ],
};
