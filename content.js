// BIG MUD FAN: everything that changes is in this file.
// Edit the words between the "quotes", save, and the page updates. Keep the commas.

window.site = {

  // ---- Links -------------------------------------------------------------
  instagram: "https://www.instagram.com/bigmudfan/",
  commissionForm: "https://forms.gle/RcmBThPvnmqTceUt9",
  shop: "",          // paste an Etsy shop address here and a Shop link appears. Empty = no link.

  // ---- Commissions -------------------------------------------------------
  // Busy month? Change true to false. The form links go away and pausedNote shows instead.
  commissionsOpen: true,
  pausedNote: "Commissions are paused for now. I post new work on Instagram first.",

  // ---- Words -------------------------------------------------------------
  tagline: "makin weird things out of mud",
  about: "I’m Sascha, a mechanical engineer and ceramic artist in Boston. In my studio, a hand can be a handle, a pedestal, or the only thing holding two vessels together.",
  aboutPhoto: "wheel.jpg",

  // ---- The shelf at the top (cut-out photos, up to three) ------------------
  // "describe" is read aloud by screen readers. It does not show on the page.
  shelf: [
    { photo: "cutout-fingertips.png",    describe: "A pot on fingertips",         height: 60 },
    { photo: "cutout-held-together.png", describe: "Two vessels held together",   height: 100 },
    { photo: "cutout-palm.png",          describe: "A palm around the base",      height: 74 }
  ],

  // ---- The work ------------------------------------------------------------
  // One block per piece, shown in this order. Move a block to reorder.
  //   show: false   hides a piece without deleting it
  //   size          optional, for example "9 in tall"
  //   shopLink      optional, the Etsy page for that one piece
  work: [
    {
      photo: "pair.jpg",
      title: "Hand-held vessels",
      note: "One pot rests on fingertips. Two hands hold the other together.",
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
      note: "A low palm supports a vessel with an uneven lip.",
      size: "",
      shopLink: "",
      show: true
    },
    {
      photo: "palms.jpg",
      title: "Coaster studies",
      note: "The same hand, tried a few different ways around a disc.",
      size: "",
      shopLink: "",
      show: true
    },
    {
      photo: "grip.jpg",
      title: "Knuckle detail",
      note: "Fine ridges and folds cross the back of the hand.",
      size: "",
      shopLink: "",
      show: true
    }
  ]
};
