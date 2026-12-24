// BIG MUD FAN: everything that changes is in this file.
// Edit the words between the "quotes", save, and the page updates. Keep the commas.

window.site = {

  // ---- Links -------------------------------------------------------------
  instagram: "https://www.instagram.com/bigmudfan/",
  commissionForm: "https://forms.gle/RcmBThPvnmqTceUt9",
  emailList: "",     // paste a sign-up link here and an "Email me when there's new work" link appears.
  shop: "",          // paste an Etsy shop address here and a Shop link appears. Empty = no link.

  // ---- Commissions -------------------------------------------------------
  // Busy month? Change true to false. The form links go away and pausedNote shows instead.
  commissionsOpen: true,
  pausedNote: "Not taking commissions right now. DM me and I’ll let you know when I am.",

  // ---- Words -------------------------------------------------------------
  tagline: "makin weird things out of mud",
  about: "Hey! I’m Sascha, a mechanical engineer and ceramic artist based in Boston. I make pots with hands on them. Sometimes the hands are the only thing holding the pot together.",
  aboutPhoto: "wheel.jpg",
  portrait: "portrait.jpg",     // a small photo of you. Empty = no portrait.
  askTitle: "Want something weird?",
  ask: "DM me or fill out the form. Tell me the size, the style, and what you want the hands to be doing. One piece or a matching set, either works.",
  askPS: "PS, everything you put in the form stays private.",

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
