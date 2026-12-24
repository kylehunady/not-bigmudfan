// BIG MUD FAN: everything that changes is in this file.
// Edit the words between the "quotes", save, and the page updates. Keep the commas.

window.site = {

  // ---- Quick links ---------------------------------------------------------
  // The row under the pots. Copy a line to add a link, delete a line to remove one.
  // Later on, for example:  { label: "Shop", url: "https://www.etsy.com/shop/your-shop" },
  links: [
    { label: "Instagram", url: "https://www.instagram.com/bigmudfan/" },
    { label: "Commissions and inquiries", url: "https://forms.gle/RcmBThPvnmqTceUt9" }
  ],
  instagram: "https://www.instagram.com/bigmudfan/",
  commissionForm: "https://forms.gle/RcmBThPvnmqTceUt9",

  // ---- Commissions -------------------------------------------------------
  // Busy month? Change true to false. Every link to the form goes away and pausedNote shows instead.
  commissionsOpen: true,
  pausedNote: "Not taking commissions right now. DM me and I’ll let you know when I am.",

  // ---- Words -------------------------------------------------------------
  tagline: "makin weird things out of mud",
  about: "Hey! I’m Sascha, a mechanical engineer and ceramic artist based in Boston. I make pots with hands on them. Sometimes the hands are the only thing holding the pot together.",
  aboutPhoto: "wheel.jpg",
  portrait: "portrait.jpg",     // a small photo of you. Empty = no portrait.

  // ---- The shelf at the top (cut-out photos, up to three) ------------------
  // "describe" is read aloud by screen readers. It does not show on the page.
  shelf: [
    { photo: "cutout-fingertips.png",    describe: "A pot on fingertips",         height: 60 },
    { photo: "cutout-held-together.png", describe: "Two vessels held together",   height: 100 },
    { photo: "cutout-palm.png",          describe: "A palm around the base",      height: 74 }
  ],

  // ---- The gallery ------------------------------------------------------------
  // One block per piece, shown in this order. Move a block to reorder.
  //   show: false   hides a piece without deleting it
  //   size          optional, for example "9 in tall"
  //   shopLink      optional, the Etsy page for that one piece
  work: [
    {
      photo: "pair.jpg",
      title: "Hand-held vessels",
      note: "One pot sits on its fingertips. The other one is being held together.",
      size: "",
      shopLink: "",
      show: true
    },
    {
      photo: "bridge.jpg",
      title: "In between",
      note: "Look at the gap between the pots. Only the fingers connect them.",
      size: "",
      shopLink: "",
      show: true
    },
    {
      photo: "cradle.jpg",
      title: "Cradle",
      note: "One palm, one pot, one wobbly rim.",
      size: "",
      shopLink: "",
      show: true
    },
    {
      photo: "palms.jpg",
      title: "Coaster studies",
      note: "Coasters, but a hand is holding them. Still working out the grip.",
      size: "",
      shopLink: "",
      show: true
    },
    {
      photo: "grip.jpg",
      title: "Knuckle detail",
      note: "Knuckles, up close.",
      size: "",
      shopLink: "",
      show: true
    }
  ]
};
