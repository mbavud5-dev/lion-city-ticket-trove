// Listing data taken from the owner's site (ticketmaster.sg). Images are stored as app assets.
export type Img = { src: string; w: number; h: number };
export type Country = { href: string; lang: string; flag: string; name: string };
export type Banner = { href: string; title: string; desktop: Img; mobile: Img };
export type Card = { href: string; title: string; img: Img; date?: string };
export type Session = { when: string; name: string; status: string | null };
export type SiteEvent = {
  slug: string;
  title: string;
  img: Img;
  label: string | null;
  start: string | null;
  end: string | null;
  venues: string[];
  venueSlugs: string[];
  sessions: Session[];
  categories: string[];
  latest: boolean;
  order: number;
  lorder: number;
};
export type Category = { slug: string; title: string; img: Img; banner: Img | null; mobileBanner: Img | null };
export type Venue = { slug: string; title: string; img: Img; banner: Img | null; mobileBanner: Img | null; about: string };

export const COUNTRIES: Country[] = [
 {
  "href": "https://www.ticketmaster.com.au",
  "lang": "en",
  "flag": "/site-assets/images/flags/au.svg",
  "name": "Australia"
 },
 {
  "href": "https://www.ticketmaster.be",
  "lang": "en",
  "flag": "/site-assets/images/flags/be.svg",
  "name": "Belgium"
 },
 {
  "href": "https://www.ticketmaster.com.br",
  "lang": "en",
  "flag": "/site-assets/images/flags/br.svg",
  "name": "Brasil"
 },
 {
  "href": "https://www.ticketmaster.ca",
  "lang": "en",
  "flag": "/site-assets/images/flags/ca.svg",
  "name": "Canada"
 },
 {
  "href": "https://www.ticketmaster.cz",
  "lang": "cs",
  "flag": "/site-assets/images/flags/cz.svg",
  "name": "Česká republika"
 },
 {
  "href": "https://www.ticketmaster.cl",
  "lang": "en",
  "flag": "/site-assets/images/flags/cl.svg",
  "name": "Chile"
 },
 {
  "href": "https://www.ticketmaster.cy/",
  "lang": "el",
  "flag": "/site-assets/images/flags/cy.svg",
  "name": "Cyprus"
 },
 {
  "href": "https://www.ticketmaster.dk",
  "lang": "da",
  "flag": "/site-assets/images/flags/dk.svg",
  "name": "Danmark"
 },
 {
  "href": "https://www.ticketmaster.de",
  "lang": "de",
  "flag": "/site-assets/images/flags/de.svg",
  "name": "Deutschland"
 },
 {
  "href": "https://www.ticketmaster.es",
  "lang": "es",
  "flag": "/site-assets/images/flags/es.svg",
  "name": "España"
 },
 {
  "href": "https://www.ticketmaster.fr",
  "lang": "en",
  "flag": "/site-assets/images/flags/fr.svg",
  "name": "France"
 },
 {
  "href": "https://www.ticketmaster.ie",
  "lang": "it",
  "flag": "/site-assets/images/flags/ie.svg",
  "name": "Ireland"
 },
 {
  "href": "https://www.ticketmaster.co.il/homepage/ALL/iw",
  "lang": "he",
  "flag": "/site-assets/images/flags/il.svg",
  "name": "Israel"
 },
 {
  "href": "https://www.ticketmaster.it",
  "lang": "it",
  "flag": "/site-assets/images/flags/it.svg",
  "name": "Italia"
 },
 {
  "href": "https://www.ticketmaster.com.mx",
  "lang": "es",
  "flag": "/site-assets/images/flags/mx.svg",
  "name": "México"
 },
 {
  "href": "https://www.ticketmaster.nl",
  "lang": "nl",
  "flag": "/site-assets/images/flags/nl.svg",
  "name": "Nederland"
 },
 {
  "href": "https://www.ticketmaster.co.nz",
  "lang": "en",
  "flag": "/site-assets/images/flags/nz.svg",
  "name": "New Zealand"
 },
 {
  "href": "https://www.ticketmaster.no",
  "lang": "no",
  "flag": "/site-assets/images/flags/no.svg",
  "name": "Norge"
 },
 {
  "href": "https://www.ticketmaster.at",
  "lang": "de",
  "flag": "/site-assets/images/flags/at.svg",
  "name": "Österreich"
 },
 {
  "href": "https://www.ticketmaster.pe/",
  "lang": "es",
  "flag": "/site-assets/images/flags/pe.svg",
  "name": "Peru"
 },
 {
  "href": "https://ticketmaster.ph/",
  "lang": "en",
  "flag": "/site-assets/images/flags/ph.svg",
  "name": "Philippines"
 },
 {
  "href": "https://www.ticketmaster.pl",
  "lang": "pl",
  "flag": "/site-assets/images/flags/pl.svg",
  "name": "Polska"
 },
 {
  "href": "https://www.ticketmaster.co.za",
  "lang": "en",
  "flag": "/site-assets/images/flags/za.svg",
  "name": "South Africa"
 },
 {
  "href": "https://www.ticketmaster.fi",
  "lang": "fi",
  "flag": "/site-assets/images/flags/fi.svg",
  "name": "Suomi"
 },
 {
  "href": "https://www.ticketmaster.se",
  "lang": "sv",
  "flag": "/site-assets/images/flags/se.svg",
  "name": "Sverige"
 },
 {
  "href": "https://www.ticketmaster.ch",
  "lang": "en",
  "flag": "/site-assets/images/flags/ch.svg",
  "name": "Switzerland"
 },
 {
  "href": "https://tixcraft.com",
  "lang": "en",
  "flag": "/site-assets/images/flags/tw.svg",
  "name": "Taiwan"
 },
 {
  "href": "https://ticketmaster.co.th/",
  "lang": "en",
  "flag": "/site-assets/images/flags/th.svg",
  "name": "Thailand"
 },
 {
  "href": "https://www.biletix.com",
  "lang": "tr",
  "flag": "/site-assets/images/flags/tr.svg",
  "name": "Türkiye"
 },
 {
  "href": "https://www.ticketmaster.ae",
  "lang": "en",
  "flag": "/site-assets/images/flags/ae.svg",
  "name": "United Arab Emirates"
 },
 {
  "href": "https://www.ticketmaster.co.uk",
  "lang": "en",
  "flag": "/site-assets/images/flags/uk.svg",
  "name": "United Kingdom"
 },
 {
  "href": "https://www.ticketmaster.com",
  "lang": "en",
  "flag": "/site-assets/images/flags/us.svg",
  "name": "United States"
 },
 {
  "href": "https://www.ticketmaster.gr",
  "lang": "el",
  "flag": "/site-assets/images/flags/gr.svg",
  "name": "Ελλάδα"
 }
];

export const BANNERS: Banner[] = [
 {
  "href": "/activity/detail/27sg_enwangyien",
  "title": "EN【LISTEN】World Tour Concert in Singapore EN 王翊恩【LISTEN】世界巡回演唱会 之新加坡站",
  "desktop": {
   "src": "/__l5e/assets-v1/adb6fe8f-f20a-49da-8da2-cdcbbf114de7/27sg_enwangyien_1aa5fd9a2d3d96e997ed091215aff557.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/7c644357-1b57-43d5-829b-4ed1deb9fb53/27sg_enwangyien_e8d2578f491baec9c0e68236bb341be1.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_love972",
  "title": "LOVE 972最爱音乐会",
  "desktop": {
   "src": "/__l5e/assets-v1/3e78e0f7-34de-47e6-a452-80c3ca0de85f/27sg_love972_6bdd1361474d585fdbf2c512f9dd6183.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/2e846594-f6cc-4e83-966b-b0353a7dcc2f/27sg_love972_003a80af863d0491006d65817ff66082.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_jasonleong",
  "title": "In Laughing Memory",
  "desktop": {
   "src": "/__l5e/assets-v1/b645bf13-b308-4cf7-bfa1-d3d226b67492/27sg_jasonleong_bea850690e27fcc5962535de874f0472.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/691b9e36-8d78-430f-b82d-842e07c79ea4/27sg_jasonleong_7e72e0f8241b897bd86aea6ad5e489a3.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_classics",
  "title": "葉麗儀 × 陳潔靈《Timeless Classics 盛世经典演唱会》新加坡站",
  "desktop": {
   "src": "/__l5e/assets-v1/d090d735-57e1-4235-80b7-288335428544/27sg_classics_f4c61e78e9c0e786dc266291b2938250.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/80395d88-7003-4085-83a4-61551d52ae6b/27sg_classics_35105a63c7a13b6deab81de4b082e1e8.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_masiwei",
  "title": "2027马思唯乐透人生巡回演唱会 – 新加坡 2027 MASIWEI THE LOTTERY TOUR - SINGAPORE",
  "desktop": {
   "src": "/__l5e/assets-v1/70437921-db71-42db-ade0-f70d8cecf646/27sg_masiwei_b0dbd6db425a012b27df65a8066da2f7.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/4018cae2-b568-4dcb-9db3-befe74dc7252/27sg_masiwei_1b8b19a980d1044053a557060e49b851.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_yellowcard",
  "title": "YELLOWCARD LIVE IN SINGAPORE",
  "desktop": {
   "src": "/__l5e/assets-v1/d76a67ff-1135-4110-9c6b-8f31d3988f45/27sg_yellowcard_5332b0b9ff387a5842c7960242afd0fe.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/6d175ce2-550a-4e23-8f9f-5a63894601d3/27sg_yellowcard_838bf2a948c9e53661eb72999b1f9191.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_tiffany",
  "title": "Tiffany: 40th Anniversary Greatest Hits – Live in Singapore",
  "desktop": {
   "src": "/__l5e/assets-v1/5f4e5af8-65b9-4c86-9d5c-57a9fc44b606/27sg_tiffany_fe68375e6eedac7a833c559e8f038417.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/8cc07a0d-d71e-4010-94d7-1a9304965ae3/27sg_tiffany_f074969605fded35dec8677b986cc406.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_mothersday",
  "title": "世上只有妈妈好演唱会 - 新加坡站",
  "desktop": {
   "src": "/__l5e/assets-v1/817f617b-8df2-462d-9e57-cfc0b7873b63/27sg_mothersday_c12c012f2525c1cac1cfa602650f3847.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/a40d51ac-cba3-4e0e-88a3-087d78afcfd1/27sg_mothersday_b3889b6fc588b6386859052b1156651c.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_minami",
  "title": "Minami \"Timesick Traveler 2027\" Asia Tour in Singapore",
  "desktop": {
   "src": "/__l5e/assets-v1/e24012c1-4279-4e3c-93be-c9aa94e6d9ae/27sg_minami_e33f2d00acf61674976caa84186b4a78.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/fbda3398-1f37-433a-b15a-2d30df42eeaf/27sg_minami_2cc6db2732e18ce37faf4085dd78225d.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_torikelly",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/99c1941d-fa9b-498c-8603-b9549481b44c/27sg_torikelly_756c0f6fb528dc16ed524518ae405820.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/83e42785-4c9c-4eb3-9313-5c760fc45217/27sg_torikelly_3a62098c70b9c4b66e8a09dda1dadc0c.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_songs4",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/683a0e42-c4c4-4774-8719-56db9f189445/27sg_songs4_c6fda7eec46c1b7a9928fb74a577f971.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/cd955d96-32d7-42ca-b43a-d6b17e0e1d5d/27sg_songs4_d8e0e8abcaa8142c7dcc7fa203c156f1.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_katseye",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/c5573bca-e02b-4972-92c9-e9080c54bc1b/27sg_katseye_26d7b379d711ea183118a748585c74a9.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/99a192ba-bc18-4513-a858-2aaf31c9165d/27sg_katseye_9ac4f0414969b6249c0f10599d6fea9a.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_qwer",
  "title": "QWER 2nd TOUR < ROCKATION : ROCKET LAUNCH!! > IN SINGAPORE",
  "desktop": {
   "src": "/__l5e/assets-v1/f74bc221-6735-4361-8b86-a03215e73900/27sg_qwer_d9832f87af284f8a2af7e5f57f070abe.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/7be44044-a2b6-49f6-849b-93a5bd1f4e16/27sg_qwer_ecf46cbddd93529607ef663dfcb04487.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_garethgates",
  "title": "[CANCELLED] Gareth Gates 25th Anniversary Live in Singapore",
  "desktop": {
   "src": "/__l5e/assets-v1/700378ed-461c-4009-8f8d-4bd877c5962c/27sg_garethgates_76ee420c4ff80ffa3e705b84d3d45996.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/b2cd153a-cdbf-4c47-b576-90dac8bd226a/27sg_garethgates_db055fb153805ab769267e954f95b7d3.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_doi",
  "title": "Disney On Ice presents Let's Dance!",
  "desktop": {
   "src": "/__l5e/assets-v1/530dac24-6c37-477e-9975-cc34a25518f8/27sg_doi_5bb7213155e5b4b675418945e92bcad0.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/019172fa-e25d-42f2-95a3-482745859afe/27sg_doi_491e913c7f6d1dcb47915f1fae73ccc1.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_m2m",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/550cb260-614c-4f24-965d-091c5a245b90/27sg_m2m_62a9f0f345462b9f40c7cfc05cdd7675.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/2094b6fe-5c93-423e-a98f-609b6d191d62/27sg_m2m_0644aba8b9b7e7a03887dcae900bc830.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_brunomars",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/ed1b60e2-3083-410b-bc8f-db11d90fb4cf/27sg_brunomars_4fc1168f3d661ebf32a5f8c17d69812e.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/8e4d275f-b026-4371-bdce-898ced086325/27sg_brunomars_e5cba1fbfb8bd004c56e21006c3ba5a6.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_jaychou",
  "title": "Jay Chou “Carnival Ⅱ” World Tour 2027 in Singapore 「晴天 新加坡 嘉年华Ⅱ」2027 周杰伦世界巡回演唱会",
  "desktop": {
   "src": "/__l5e/assets-v1/0515cd68-7261-4e2a-865a-de979d57a148/27sg_jaychou_a15dfff75d2381cdeb404b79d35922a6.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/e72f4ec8-2019-4c22-b244-66121ff80512/27sg_jaychou_4d8121f6a218e6a48c175bf71df6655f.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_bbdb",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/efd8efff-36d2-4eae-b6b0-9e856c496e65/27sg_bbdb_d557f4289394bb179305514c16e7905d.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/2430c696-058d-4fb6-b2ec-b516299bf04e/27sg_bbdb_c6ff046226fae54636acb744c7783010.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_enhypen",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/6d545953-da75-4616-b0e0-bb35d14b69a8/27sg_enhypen_d5682bd93f3d965ddc4f13b58fe88d27.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/4ee59439-9dea-4623-8e68-6b282211f300/27sg_enhypen_1514409d8801a50f7191c2271fa9fb69.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_caoyang",
  "title": "曹杨 Young「仅你可见 For Your Eyes Only」LIVE IN SINGAPORE Young “For Your Eyes Only” LIVE IN SINGAPORE",
  "desktop": {
   "src": "/__l5e/assets-v1/1b1a6dff-64a7-41af-9723-5e81975f2db1/27sg_caoyang_d77416ff544deecd8dcdede73c376903.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/78319c2a-6cfe-4527-8ef3-9239479aa5f2/27sg_caoyang_2f2aa42d8621b4d64ec835fade4f3a41.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_tayaworship",
  "title": "TAYA: A Night Of Worship",
  "desktop": {
   "src": "/__l5e/assets-v1/4c2469ee-52c0-4f46-8fd4-d433a37cbfda/27sg_tayaworship_888b6c92c159734b71ef3ea7423a5904.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/5287731d-edba-4b5d-a0b8-aae7b9550658/27sg_tayaworship_68b401262da2e9a397a8353c75850f06.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_milet",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/c0d8ebec-75b4-4b3f-b889-828f90d0e31f/27sg_milet_73e3d5d91b189a59c08b3ce415eb1b57.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/97f647fd-507b-4ad2-b722-e41de7593eab/27sg_milet_8686d8f9f75910f344c052ac7fed01b8.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_westlife",
  "title": "Westlife 25: The Anniversary World Tour",
  "desktop": {
   "src": "/__l5e/assets-v1/7bf0cbe2-4323-4b1e-86ae-bd3484325da4/27sg_westlife_e049cd47902c7ce21a12e6e65923e5b6.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/e7bc1f5b-f163-4e48-8a61-aab5e325cad9/27sg_westlife_34b9ee6216adb3c8ce95b29561ab95c4.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_maroon5",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/3a3ee07d-1d57-400d-9f5f-34fb971ec9e3/27sg_maroon5_0eafa179c002652ae4db19da237f2b8c.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/3bb061f3-15e7-4d16-9a5c-2ee273160cea/27sg_maroon5_86a0ae1be2ddc78c97605fe0fc8931af.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_freyaskye",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/b353dd53-8727-4ebc-b111-fdc49eebaf1c/27sg_freyaskye_e4145155c133939d749791e2c7a54ddc.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/c0e2ce02-50ac-4d79-bba4-f9247d7beab2/27sg_freyaskye_c1e2eb7b0d4e32446c4f4006a8ffa2af.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_dohkyungsoo",
  "title": "2026 – 2027 DOH KYUNG SOO  CONCERT TOUR [DAY OFF] IN SINGAPORE",
  "desktop": {
   "src": "/__l5e/assets-v1/c774faf9-28ce-4801-9042-5ae8df226d4c/27sg_dohkyungsoo_f89f0b987de01d65461f30a09117b92a.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/10565127-af44-445c-8fa3-7ee2a49315a2/27sg_dohkyungsoo_56c0a44d5a0d279f12b2e484038735ad.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_kenshiyonezu",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/eef183d2-d399-4a77-b7ae-f8d000fc2384/27sg_kenshiyonezu_938f9ac6f8effbab2d99b685d7b061c9.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/4a0c49f3-a4ff-4239-ad44-1e0b9c414704/27sg_kenshiyonezu_6be2c24f23e2c3a01ab67dd10fd9c917.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_straykids",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/88da31a4-9740-4399-99ff-b3a15d721963/27sg_straykids_9d992f1dfe2f9b831cb04bce93e17e82.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/5d981dca-2dc7-4feb-9920-060f3fb0caee/27sg_straykids_22fc892fd35eade9b4de122c3a2d5b22.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_damienrice",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/db4f8624-b871-497e-b1d3-a485ce2f868a/27sg_damienrice_1a4a3594328802d889ad71649a950962.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/bca7f9b4-7247-4b9f-a590-b0b196825edd/27sg_damienrice_fa0fac52f57894c2bc715d8f0da5f5c2.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_boynextdoor",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/83d520ae-e4ed-4f0a-90b1-b4a425125b5d/27sg_boynextdoor_10ddfde18fd789f52859148e5129f204.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/e3092eb7-ced7-432a-89e2-5ec673ffd48c/27sg_boynextdoor_a19a11a7ae6df3ac6c1d90e0de443e4c.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_youngk",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/562dfcad-6473-488b-ad3d-a80f6cbe11d8/27sg_youngk_4a44e16c7cff3eb221713d4f660bd881.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/70176075-3a25-4a2c-8049-3c8ab342ac7d/27sg_youngk_54cf05d2e73ac050c08361b16c147c4a.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_yoasobi",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/81bcf88a-9499-494f-a947-c9b05cbdf54b/27sg_yoasobi_4f4111a505f8a2179f19e748fe316caf.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/22ec1138-267a-478a-9563-57c7fdc93f93/27sg_yoasobi_251edffdf70886d340ed535d51b59650.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_siennaspiro",
  "title": "Sienna Spiro: My House Tour",
  "desktop": {
   "src": "/__l5e/assets-v1/6bc271f4-89d1-46aa-a288-f4139d6c4032/27sg_siennaspiro_f9c0255ad2ef773bc81e321fa2c9c6ba.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/d7b12ea2-b6ff-4db4-809a-30d1af973501/27sg_siennaspiro_cc4d10fbb89b122d924b15961cb23dfc.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_ericmoo",
  "title": "巫启贤《一起走过40的日子》演唱会 Eric Moo - Our Journey Through 40 Years Concert",
  "desktop": {
   "src": "/__l5e/assets-v1/986598a6-2ec0-43e1-b6b5-128426cd68f8/27sg_ericmoo_7554f4204c4add41cb59d2e9e7c241ba.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/73d6717e-39fc-42b3-a95e-879c1c1b0207/27sg_ericmoo_dede578e858b048d3f059ca9d75cf990.webp",
   "w": 380,
   "h": 200
  }
 }
];

export const TOP_PICKS: Banner[] = [
 {
  "href": "/activity/detail/27sg_westlife",
  "title": "Westlife 25: The Anniversary World Tour",
  "desktop": {
   "src": "/__l5e/assets-v1/7bf0cbe2-4323-4b1e-86ae-bd3484325da4/27sg_westlife_e049cd47902c7ce21a12e6e65923e5b6.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/e7bc1f5b-f163-4e48-8a61-aab5e325cad9/27sg_westlife_34b9ee6216adb3c8ce95b29561ab95c4.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_rebels",
  "title": "REBELS, The Musical",
  "desktop": {
   "src": "/__l5e/assets-v1/f514b233-c1a3-4e3e-8053-dd186c057500/27sg_rebels_f346a1cf72d5d83fabd32d445506774d.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/6532bbe2-c57e-494d-8fe3-14bc6ce47d5f/27sg_rebels_8deeb6144887c65997ce1f4c0659887b.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_enhypen",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/6d545953-da75-4616-b0e0-bb35d14b69a8/27sg_enhypen_d5682bd93f3d965ddc4f13b58fe88d27.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/4ee59439-9dea-4623-8e68-6b282211f300/27sg_enhypen_1514409d8801a50f7191c2271fa9fb69.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_freyaskye",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/b353dd53-8727-4ebc-b111-fdc49eebaf1c/27sg_freyaskye_e4145155c133939d749791e2c7a54ddc.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/c0e2ce02-50ac-4d79-bba4-f9247d7beab2/27sg_freyaskye_c1e2eb7b0d4e32446c4f4006a8ffa2af.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_maroon5",
  "title": "",
  "desktop": {
   "src": "/__l5e/assets-v1/3a3ee07d-1d57-400d-9f5f-34fb971ec9e3/27sg_maroon5_0eafa179c002652ae4db19da237f2b8c.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/3bb061f3-15e7-4d16-9a5c-2ee273160cea/27sg_maroon5_86a0ae1be2ddc78c97605fe0fc8931af.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_mothersday",
  "title": "世上只有妈妈好演唱会 - 新加坡站",
  "desktop": {
   "src": "/__l5e/assets-v1/817f617b-8df2-462d-9e57-cfc0b7873b63/27sg_mothersday_c12c012f2525c1cac1cfa602650f3847.webp",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "/__l5e/assets-v1/a40d51ac-cba3-4e0e-88a3-087d78afcfd1/27sg_mothersday_b3889b6fc588b6386859052b1156651c.webp",
   "w": 380,
   "h": 200
  }
 }
];

export const HOME_UPCOMING: Card[] = [
 {
  "href": "/activity/detail/27sg_caoyang",
  "title": "曹杨 Young「仅你可见 For Your Eyes Only」LIVE IN SINGAPORE Young “For Your Eyes Only” LIVE IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/78319c2a-6cfe-4527-8ef3-9239479aa5f2/27sg_caoyang_2f2aa42d8621b4d64ec835fade4f3a41.webp",
   "w": 380,
   "h": 200
  },
  "date": "02 Jan 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_ericmoo",
  "title": "巫启贤《一起走过40的日子》演唱会 Eric Moo - Our Journey Through 40 Years Concert",
  "img": {
   "src": "/__l5e/assets-v1/73d6717e-39fc-42b3-a95e-879c1c1b0207/27sg_ericmoo_dede578e858b048d3f059ca9d75cf990.webp",
   "w": 380,
   "h": 200
  },
  "date": "03 Jan 2027 (Sun.)"
 },
 {
  "href": "/activity/detail/27sg_qwer",
  "title": "QWER 2nd TOUR < ROCKATION : ROCKET LAUNCH!! > IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/7be44044-a2b6-49f6-849b-93a5bd1f4e16/27sg_qwer_ecf46cbddd93529607ef663dfcb04487.webp",
   "w": 380,
   "h": 200
  },
  "date": "08 Jan 2027 (Fri.) ~ 09 Jan 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_jaychou",
  "title": "Jay Chou “Carnival Ⅱ” World Tour 2027 in Singapore 「晴天 新加坡 嘉年华Ⅱ」2027 周杰伦世界巡回演唱会",
  "img": {
   "src": "/__l5e/assets-v1/e72f4ec8-2019-4c22-b244-66121ff80512/27sg_jaychou_4d8121f6a218e6a48c175bf71df6655f.webp",
   "w": 380,
   "h": 200
  },
  "date": "08 Jan 2027 (Fri.) ~ 10 Jan 2027 (Sun.)"
 },
 {
  "href": "/activity/detail/27sg_dohkyungsoo",
  "title": "2026 – 2027 DOH KYUNG SOO  CONCERT TOUR [DAY OFF] IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/10565127-af44-445c-8fa3-7ee2a49315a2/27sg_dohkyungsoo_56c0a44d5a0d279f12b2e484038735ad.webp",
   "w": 380,
   "h": 200
  },
  "date": "09 Jan 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_siennaspiro",
  "title": "Sienna Spiro: My House Tour",
  "img": {
   "src": "/__l5e/assets-v1/d7b12ea2-b6ff-4db4-809a-30d1af973501/27sg_siennaspiro_cc4d10fbb89b122d924b15961cb23dfc.webp",
   "w": 380,
   "h": 200
  },
  "date": "11 Jan 2027 (Mon.)"
 },
 {
  "href": "/activity/detail/27sg_westlife",
  "title": "Westlife 25: The Anniversary World Tour",
  "img": {
   "src": "/__l5e/assets-v1/e7bc1f5b-f163-4e48-8a61-aab5e325cad9/27sg_westlife_34b9ee6216adb3c8ce95b29561ab95c4.webp",
   "w": 380,
   "h": 200
  },
  "date": "16 Jan 2027 (Sat.) ~ 18 Jan 2027 (Mon.)"
 },
 {
  "href": "/activity/detail/27sg_garethgates",
  "title": "[CANCELLED] Gareth Gates 25th Anniversary Live in Singapore",
  "img": {
   "src": "/__l5e/assets-v1/b2cd153a-cdbf-4c47-b576-90dac8bd226a/27sg_garethgates_db055fb153805ab769267e954f95b7d3.webp",
   "w": 380,
   "h": 200
  },
  "date": "22 Jan 2027 (Fri.)"
 },
 {
  "href": "/activity/detail/27sg_tayaworship",
  "title": "TAYA: A Night Of Worship",
  "img": {
   "src": "/__l5e/assets-v1/5287731d-edba-4b5d-a0b8-aae7b9550658/27sg_tayaworship_68b401262da2e9a397a8353c75850f06.webp",
   "w": 380,
   "h": 200
  },
  "date": "22 Jan 2027 (Fri.)"
 },
 {
  "href": "/activity/detail/27sg_boynextdoor",
  "title": "BOYNEXTDOOR TOUR ‘KNOCK ON VOL. 2’ IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/e3092eb7-ced7-432a-89e2-5ec673ffd48c/27sg_boynextdoor_a19a11a7ae6df3ac6c1d90e0de443e4c.webp",
   "w": 380,
   "h": 200
  },
  "date": "23 Jan 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_songs4",
  "title": "Songs That Keep Us Together 4 Concert",
  "img": {
   "src": "/__l5e/assets-v1/cd955d96-32d7-42ca-b43a-d6b17e0e1d5d/27sg_songs4_d8e0e8abcaa8142c7dcc7fa203c156f1.webp",
   "w": 380,
   "h": 200
  },
  "date": "23 Jan 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_youngk",
  "title": "Young K Solo Tour < YOUNGEST > In SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/70176075-3a25-4a2c-8049-3c8ab342ac7d/27sg_youngk_54cf05d2e73ac050c08361b16c147c4a.webp",
   "w": 380,
   "h": 200
  },
  "date": "23 Jan 2027 (Sat.)"
 }
];

export const HOME_LATEST: Card[] = [
 {
  "href": "/activity/detail/27sg_enwangyien",
  "title": "EN【LISTEN】World Tour Concert in Singapore EN 王翊恩【LISTEN】世界巡回演唱会 之新加坡站",
  "img": {
   "src": "/__l5e/assets-v1/7c644357-1b57-43d5-829b-4ed1deb9fb53/27sg_enwangyien_e8d2578f491baec9c0e68236bb341be1.webp",
   "w": 380,
   "h": 200
  },
  "date": "24 Jan 2027 (Sun.)"
 },
 {
  "href": "/activity/detail/27sg_rebels",
  "title": "REBELS, The Musical",
  "img": {
   "src": "/__l5e/assets-v1/6532bbe2-c57e-494d-8fe3-14bc6ce47d5f/27sg_rebels_8deeb6144887c65997ce1f4c0659887b.webp",
   "w": 380,
   "h": 200
  },
  "date": "05 Feb 2027 (Fri.)"
 },
 {
  "href": "/activity/detail/27sg_masiwei",
  "title": "2027马思唯乐透人生巡回演唱会 – 新加坡 2027 MASIWEI THE LOTTERY TOUR - SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/4018cae2-b568-4dcb-9db3-befe74dc7252/27sg_masiwei_1b8b19a980d1044053a557060e49b851.webp",
   "w": 380,
   "h": 200
  },
  "date": "13 Feb 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_love972",
  "title": "LOVE 972最爱音乐会",
  "img": {
   "src": "/__l5e/assets-v1/2e846594-f6cc-4e83-966b-b0353a7dcc2f/27sg_love972_003a80af863d0491006d65817ff66082.webp",
   "w": 380,
   "h": 200
  },
  "date": "27 Jan 2027 (Wed.)"
 },
 {
  "href": "/activity/detail/27sg_minami",
  "title": "Minami \"Timesick Traveler 2027\" Asia Tour in Singapore",
  "img": {
   "src": "/__l5e/assets-v1/fbda3398-1f37-433a-b15a-2d30df42eeaf/27sg_minami_2cc6db2732e18ce37faf4085dd78225d.webp",
   "w": 380,
   "h": 200
  },
  "date": "05 Mar 2027 (Fri.)"
 },
 {
  "href": "/activity/detail/27sg_yellowcard",
  "title": "YELLOWCARD LIVE IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/6d175ce2-550a-4e23-8f9f-5a63894601d3/27sg_yellowcard_838bf2a948c9e53661eb72999b1f9191.webp",
   "w": 380,
   "h": 200
  },
  "date": "20 Apr 2027 (Tue.)"
 },
 {
  "href": "/activity/detail/27sg_classics",
  "title": "葉麗儀 × 陳潔靈《Timeless Classics 盛世经典演唱会》新加坡站",
  "img": {
   "src": "/__l5e/assets-v1/80395d88-7003-4085-83a4-61551d52ae6b/27sg_classics_35105a63c7a13b6deab81de4b082e1e8.webp",
   "w": 380,
   "h": 200
  },
  "date": "21 Feb 2027 (Sun.)"
 },
 {
  "href": "/activity/detail/27sg_jasonleong",
  "title": "In Laughing Memory",
  "img": {
   "src": "/__l5e/assets-v1/691b9e36-8d78-430f-b82d-842e07c79ea4/27sg_jasonleong_7e72e0f8241b897bd86aea6ad5e489a3.webp",
   "w": 380,
   "h": 200
  },
  "date": "03 Apr 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_tiffany",
  "title": "Tiffany: 40th Anniversary Greatest Hits – Live in Singapore",
  "img": {
   "src": "/__l5e/assets-v1/8cc07a0d-d71e-4010-94d7-1a9304965ae3/27sg_tiffany_f074969605fded35dec8677b986cc406.webp",
   "w": 380,
   "h": 200
  },
  "date": "19 Feb 2027 (Fri.)"
 },
 {
  "href": "/activity/detail/27sg_mothersday",
  "title": "世上只有妈妈好演唱会 - 新加坡站",
  "img": {
   "src": "/__l5e/assets-v1/a40d51ac-cba3-4e0e-88a3-087d78afcfd1/27sg_mothersday_b3889b6fc588b6386859052b1156651c.webp",
   "w": 380,
   "h": 200
  },
  "date": "08 May 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_doi",
  "title": "Disney On Ice presents Let's Dance!",
  "img": {
   "src": "/__l5e/assets-v1/019172fa-e25d-42f2-95a3-482745859afe/27sg_doi_491e913c7f6d1dcb47915f1fae73ccc1.webp",
   "w": 380,
   "h": 200
  },
  "date": "13 Mar 2027 (Sat.) ~ 21 Mar 2027 (Sun.)"
 },
 {
  "href": "/activity/detail/27sg_torikelly",
  "title": "Tori Kelly - God Must Really Love Me World Tour",
  "img": {
   "src": "/__l5e/assets-v1/83e42785-4c9c-4eb3-9313-5c760fc45217/27sg_torikelly_3a62098c70b9c4b66e8a09dda1dadc0c.webp",
   "w": 380,
   "h": 200
  },
  "date": "08 Jun 2027 (Tue.)"
 }
];

export const HOME_VENUES: Card[] = [
 {
  "href": "/venues/apex-expo",
  "title": "Apex @ EXPO",
  "img": {
   "src": "/__l5e/assets-v1/65052ae1-1df5-4dca-95af-563c13f64324/image_922f962bb22debf0ed245d4119ac4a94.webp",
   "w": 180,
   "h": 180
  }
 },
 {
  "href": "/venues/national-stadium",
  "title": "National Stadium",
  "img": {
   "src": "/__l5e/assets-v1/afb985b6-2769-460e-9582-b3a49dac41d1/image_50819ae078f604ae8861ef012bd371fc.webp",
   "w": 180,
   "h": 180
  }
 },
 {
  "href": "/venues/singapore-indoor-stadium",
  "title": "Singapore Indoor Stadium",
  "img": {
   "src": "/__l5e/assets-v1/537d2e1f-2873-48bc-bbc0-70404b294d71/image_9fdc9fcb3412c77fea4c2c36b10e07b9.webp",
   "w": 180,
   "h": 180
  }
 },
 {
  "href": "/venues/the-star-performing-arts-centre-star-theatre",
  "title": "The Star Performing Arts Centre | Star Theatre",
  "img": {
   "src": "/__l5e/assets-v1/e637a3e5-90fa-4db9-b146-e10e44629102/image_155829ba6ef9fa9cb0472ab4f12c4ef9.webp",
   "w": 180,
   "h": 180
  }
 },
 {
  "href": "/venues/capitol-theatre",
  "title": "Capitol Theatre",
  "img": {
   "src": "/__l5e/assets-v1/11fd4ae4-6344-4d84-a343-34881f7b5983/image_08f7f82dd2cea01d8a705d7001a858f1.webp",
   "w": 180,
   "h": 180
  }
 },
 {
  "href": "/venues/esplanade-theatre",
  "title": "Esplanade Theatre ",
  "img": {
   "src": "/__l5e/assets-v1/17841842-8d21-4528-8f08-c8012f5475b7/image_5edb916f6355fdaf98f6031182fd532c.webp",
   "w": 180,
   "h": 180
  }
 }
];

export const EVENTS: SiteEvent[] = [
 {
  "slug": "27sg_caoyang",
  "title": "曹杨 Young「仅你可见 For Your Eyes Only」LIVE IN SINGAPORE Young “For Your Eyes Only” LIVE IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/78319c2a-6cfe-4527-8ef3-9239479aa5f2/27sg_caoyang_2f2aa42d8621b4d64ec835fade4f3a41.webp",
   "w": 380,
   "h": 200
  },
  "label": "02 Jan 2027 (Sat.)",
  "start": "2027-01-02",
  "end": "2027-01-02",
  "venues": [
   "Resorts World Convention Centre"
  ],
  "venueSlugs": [],
  "sessions": [
   {
    "when": "02 Jan 2027 (Sat.) 06:00 pm",
    "name": "曹杨 Young「仅你可见 For Your Eyes Only」LIVE IN SINGAPORE Young “For Your Eyes Only” LIVE IN SINGAPORE",
    "status": null
   }
  ],
  "categories": [
   "concerts"
  ],
  "latest": false,
  "order": 0,
  "lorder": 9999
 },
 {
  "slug": "27sg_ericmoo",
  "title": "巫启贤《一起走过40的日子》演唱会 Eric Moo - Our Journey Through 40 Years Concert",
  "img": {
   "src": "/__l5e/assets-v1/73d6717e-39fc-42b3-a95e-879c1c1b0207/27sg_ericmoo_dede578e858b048d3f059ca9d75cf990.webp",
   "w": 380,
   "h": 200
  },
  "label": "03 Jan 2027 (Sun.)",
  "start": "2027-01-03",
  "end": "2027-01-03",
  "venues": [
   "Resorts World Convention Centre"
  ],
  "venueSlugs": [],
  "sessions": [
   {
    "when": "03 Jan 2027 (Sun.) 08:00 pm",
    "name": "巫启贤《一起走过40的日子》演唱会 Eric Moo - Our Journey Through 40 Years Concert",
    "status": null
   }
  ],
  "categories": [
   "concerts"
  ],
  "latest": false,
  "order": 1,
  "lorder": 9999
 },
 {
  "slug": "27sg_jaychou",
  "title": "Jay Chou “Carnival Ⅱ” World Tour 2027 in Singapore 「晴天 新加坡 嘉年华Ⅱ」2027 周杰伦世界巡回演唱会",
  "img": {
   "src": "/__l5e/assets-v1/e72f4ec8-2019-4c22-b244-66121ff80512/27sg_jaychou_4d8121f6a218e6a48c175bf71df6655f.webp",
   "w": 380,
   "h": 200
  },
  "label": "08 Jan 2027 (Fri.) ~ 10 Jan 2027 (Sun.)",
  "start": "2027-01-08",
  "end": "2027-01-10",
  "venues": [
   "National Stadium"
  ],
  "venueSlugs": [
   "national-stadium"
  ],
  "sessions": [
   {
    "when": "08 Jan 2027 (Fri.) 08:00 pm",
    "name": "Jay Chou “Carnival Ⅱ” World Tour 2027 in Singapore 「晴天 新加坡 嘉年华Ⅱ」2027 周杰伦世界巡回演唱会",
    "status": null
   },
   {
    "when": "09 Jan 2027 (Sat.) 07:30 pm",
    "name": "Jay Chou “Carnival Ⅱ” World Tour 2027 in Singapore 「晴天 新加坡 嘉年华Ⅱ」2027 周杰伦世界巡回演唱会",
    "status": null
   },
   {
    "when": "10 Jan 2027 (Sun.) 07:30 pm",
    "name": "Jay Chou “Carnival Ⅱ” World Tour 2027 in Singapore 「晴天 新加坡 嘉年华Ⅱ」2027 周杰伦世界巡回演唱会",
    "status": null
   }
  ],
  "categories": [
   "concerts"
  ],
  "latest": false,
  "order": 3,
  "lorder": 9999
 },
 {
  "slug": "27sg_qwer",
  "title": "QWER 2nd TOUR < ROCKATION : ROCKET LAUNCH!! > IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/7be44044-a2b6-49f6-849b-93a5bd1f4e16/27sg_qwer_ecf46cbddd93529607ef663dfcb04487.webp",
   "w": 380,
   "h": 200
  },
  "label": "08 Jan 2027 (Fri.) ~ 09 Jan 2027 (Sat.)",
  "start": "2027-01-08",
  "end": "2027-01-09",
  "venues": [
   "The Theatre at Mediacorp"
  ],
  "venueSlugs": [],
  "sessions": [
   {
    "when": "08 Jan 2027 (Fri.) 08:00 pm",
    "name": "QWER 2nd TOUR < ROCKATION : ROCKET LAUNCH!! > IN SINGAPORE",
    "status": null
   },
   {
    "when": "09 Jan 2027 (Sat.) 06:00 pm",
    "name": "QWER 2nd TOUR < ROCKATION : ROCKET LAUNCH!! > IN SINGAPORE",
    "status": null
   }
  ],
  "categories": [
   "concerts"
  ],
  "latest": true,
  "order": 2,
  "lorder": 14
 },
 {
  "slug": "27sg_dohkyungsoo",
  "title": "2026 – 2027 DOH KYUNG SOO  CONCERT TOUR [DAY OFF] IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/10565127-af44-445c-8fa3-7ee2a49315a2/27sg_dohkyungsoo_56c0a44d5a0d279f12b2e484038735ad.webp",
   "w": 380,
   "h": 200
  },
  "label": "09 Jan 2027 (Sat.)",
  "start": "2027-01-09",
  "end": "2027-01-09",
  "venues": [
   "Singapore Indoor Stadium"
  ],
  "venueSlugs": [
   "singapore-indoor-stadium"
  ],
  "sessions": [
   {
    "when": "09 Jan 2027 (Sat.) 07:00 pm",
    "name": "2026 – 2027 DOH KYUNG SOO  CONCERT TOUR [DAY OFF] IN SINGAPORE",
    "status": null
   }
  ],
  "categories": [
   "concerts"
  ],
  "latest": false,
  "order": 4,
  "lorder": 9999
 },
 {
  "slug": "27sg_siennaspiro",
  "title": "Sienna Spiro: My House Tour",
  "img": {
   "src": "/__l5e/assets-v1/d7b12ea2-b6ff-4db4-809a-30d1af973501/27sg_siennaspiro_cc4d10fbb89b122d924b15961cb23dfc.webp",
   "w": 380,
   "h": 200
  },
  "label": "11 Jan 2027 (Mon.)",
  "start": "2027-01-11",
  "end": "2027-01-11",
  "venues": [
   "Capitol Theatre"
  ],
  "venueSlugs": [
   "capitol-theatre"
  ],
  "sessions": [
   {
    "when": "11 Jan 2027 (Mon.) 08:00 pm",
    "name": "Sienna Spiro: My House Tour",
    "status": null
   }
  ],
  "categories": [
   "concerts"
  ],
  "latest": false,
  "order": 5,
  "lorder": 9999
 },
 {
  "slug": "27sg_westlife",
  "title": "Westlife 25: The Anniversary World Tour",
  "img": {
   "src": "/__l5e/assets-v1/e7bc1f5b-f163-4e48-8a61-aab5e325cad9/27sg_westlife_34b9ee6216adb3c8ce95b29561ab95c4.webp",
   "w": 380,
   "h": 200
  },
  "label": "16 Jan 2027 (Sat.) ~ 18 Jan 2027 (Mon.)",
  "start": "2027-01-16",
  "end": "2027-01-18",
  "venues": [
   "Singapore Indoor Stadium"
  ],
  "venueSlugs": [
   "singapore-indoor-stadium"
  ],
  "sessions": [
   {
    "when": "16 Jan 2027 (Sat.) 08:00 pm",
    "name": "Westlife 25: The Anniversary World Tour",
    "status": "Sold Out"
   },
   {
    "when": "17 Jan 2027 (Sun.) 08:00 pm",
    "name": "Westlife 25: The Anniversary World Tour",
    "status": "Sold Out"
   },
   {
    "when": "18 Jan 2027 (Mon.) 08:00 pm",
    "name": "Westlife 25: The Anniversary World Tour",
    "status": null
   }
  ],
  "categories": [
   "concerts"
  ],
  "latest": false,
  "order": 6,
  "lorder": 9999
 },
 {
  "slug": "27sg_garethgates",
  "title": "[CANCELLED] Gareth Gates 25th Anniversary Live in Singapore",
  "img": {
   "src": "/__l5e/assets-v1/b2cd153a-cdbf-4c47-b576-90dac8bd226a/27sg_garethgates_db055fb153805ab769267e954f95b7d3.webp",
   "w": 380,
   "h": 200
  },
  "label": "22 Jan 2027 (Fri.)",
  "start": "2027-01-22",
  "end": "2027-01-22",
  "venues": [
   "Festive Arts Theatre @ Our Tampines Hub"
  ],
  "venueSlugs": [],
  "sessions": [],
  "categories": [],
  "latest": true,
  "order": 7,
  "lorder": 15
 },
 {
  "slug": "27sg_tayaworship",
  "title": "TAYA: A Night Of Worship",
  "img": {
   "src": "/__l5e/assets-v1/5287731d-edba-4b5d-a0b8-aae7b9550658/27sg_tayaworship_68b401262da2e9a397a8353c75850f06.webp",
   "w": 380,
   "h": 200
  },
  "label": "22 Jan 2027 (Fri.)",
  "start": "2027-01-22",
  "end": "2027-01-22",
  "venues": [
   "Capitol Theatre"
  ],
  "venueSlugs": [
   "capitol-theatre"
  ],
  "sessions": [
   {
    "when": "22 Jan 2027 (Fri.) 08:00 pm",
    "name": "TAYA: A Night Of Worship",
    "status": null
   }
  ],
  "categories": [],
  "latest": true,
  "order": 8,
  "lorder": 19
 },
 {
  "slug": "27sg_boynextdoor",
  "title": "BOYNEXTDOOR TOUR ‘KNOCK ON VOL. 2’ IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/e3092eb7-ced7-432a-89e2-5ec673ffd48c/27sg_boynextdoor_a19a11a7ae6df3ac6c1d90e0de443e4c.webp",
   "w": 380,
   "h": 200
  },
  "label": "23 Jan 2027 (Sat.)",
  "start": "2027-01-23",
  "end": "2027-01-23",
  "venues": [
   "Singapore Indoor Stadium"
  ],
  "venueSlugs": [
   "singapore-indoor-stadium"
  ],
  "sessions": [
   {
    "when": "23 Jan 2027 (Sat.) 05:00 pm",
    "name": "BOYNEXTDOOR TOUR ‘KNOCK ON VOL. 2’ IN SINGAPORE",
    "status": null
   }
  ],
  "categories": [],
  "latest": false,
  "order": 9,
  "lorder": 9999
 },
 {
  "slug": "27sg_songs4",
  "title": "Songs That Keep Us Together 4 Concert",
  "img": {
   "src": "/__l5e/assets-v1/cd955d96-32d7-42ca-b43a-d6b17e0e1d5d/27sg_songs4_d8e0e8abcaa8142c7dcc7fa203c156f1.webp",
   "w": 380,
   "h": 200
  },
  "label": "23 Jan 2027 (Sat.)",
  "start": "2027-01-23",
  "end": "2027-01-23",
  "venues": [
   "Resorts World Convention Centre"
  ],
  "venueSlugs": [],
  "sessions": [],
  "categories": [],
  "latest": true,
  "order": 10,
  "lorder": 12
 },
 {
  "slug": "27sg_youngk",
  "title": "Young K Solo Tour < YOUNGEST > In SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/70176075-3a25-4a2c-8049-3c8ab342ac7d/27sg_youngk_54cf05d2e73ac050c08361b16c147c4a.webp",
   "w": 380,
   "h": 200
  },
  "label": "23 Jan 2027 (Sat.)",
  "start": "2027-01-23",
  "end": "2027-01-23",
  "venues": [
   "The Star Theatre"
  ],
  "venueSlugs": [
   "the-star-performing-arts-centre-star-theatre"
  ],
  "sessions": [
   {
    "when": "23 Jan 2027 (Sat.) 05:00 pm",
    "name": "Young K Solo Tour < YOUNGEST > In SINGAPORE",
    "status": null
   }
  ],
  "categories": [],
  "latest": false,
  "order": 11,
  "lorder": 9999
 },
 {
  "slug": "27sg_enwangyien",
  "title": "EN【LISTEN】World Tour Concert in Singapore EN 王翊恩【LISTEN】世界巡回演唱会 之新加坡站",
  "img": {
   "src": "/__l5e/assets-v1/7c644357-1b57-43d5-829b-4ed1deb9fb53/27sg_enwangyien_e8d2578f491baec9c0e68236bb341be1.webp",
   "w": 380,
   "h": 200
  },
  "label": "24 Jan 2027 (Sun.)",
  "start": "2027-01-24",
  "end": "2027-01-24",
  "venues": [
   "Resorts World Convention Centre"
  ],
  "venueSlugs": [],
  "sessions": [],
  "categories": [],
  "latest": true,
  "order": 12,
  "lorder": 0
 },
 {
  "slug": "27sg_love972",
  "title": "LOVE 972最爱音乐会",
  "img": {
   "src": "/__l5e/assets-v1/2e846594-f6cc-4e83-966b-b0353a7dcc2f/27sg_love972_003a80af863d0491006d65817ff66082.webp",
   "w": 380,
   "h": 200
  },
  "label": "27 Jan 2027 (Wed.)",
  "start": "2027-01-27",
  "end": "2027-01-27",
  "venues": [
   "The Theatre at Mediacorp"
  ],
  "venueSlugs": [],
  "sessions": [],
  "categories": [],
  "latest": true,
  "order": 13,
  "lorder": 3
 },
 {
  "slug": "27sg_kenshiyonezu",
  "title": "KENSHI YONEZU 2026-2027 WORLD TOUR / GHOST",
  "img": {
   "src": "/__l5e/assets-v1/4a0c49f3-a4ff-4239-ad44-1e0b9c414704/27sg_kenshiyonezu_6be2c24f23e2c3a01ab67dd10fd9c917.webp",
   "w": 380,
   "h": 200
  },
  "label": "29 Jan 2027 (Fri.) ~ 30 Jan 2027 (Sat.)",
  "start": "2027-01-29",
  "end": "2027-01-30",
  "venues": [
   "Singapore Indoor Stadium"
  ],
  "venueSlugs": [
   "singapore-indoor-stadium"
  ],
  "sessions": [
   {
    "when": "29 Jan 2027 (Fri.) 08:00 pm",
    "name": "KENSHI YONEZU 2026-2027 WORLD TOUR / GHOST",
    "status": null
   },
   {
    "when": "30 Jan 2027 (Sat.) 08:00 pm",
    "name": "KENSHI YONEZU 2026-2027 WORLD TOUR / GHOST",
    "status": null
   }
  ],
  "categories": [],
  "latest": true,
  "order": 14,
  "lorder": 17
 },
 {
  "slug": "27sg_rebels",
  "title": "REBELS, The Musical",
  "img": {
   "src": "/__l5e/assets-v1/6532bbe2-c57e-494d-8fe3-14bc6ce47d5f/27sg_rebels_8deeb6144887c65997ce1f4c0659887b.webp",
   "w": 380,
   "h": 200
  },
  "label": "05 Feb 2027 (Fri.)",
  "start": "2027-02-05",
  "end": "2027-02-05",
  "venues": [
   "Drama Centre Theatre"
  ],
  "venueSlugs": [
   "national-library-drama-centre-theatre"
  ],
  "sessions": [
   {
    "when": "05 Feb 2027 (Fri.) 03:00 pm",
    "name": "REBELS, The Musical",
    "status": null
   },
   {
    "when": "05 Feb 2027 (Fri.) 07:00 pm",
    "name": "REBELS, The Musical",
    "status": null
   }
  ],
  "categories": [],
  "latest": true,
  "order": 15,
  "lorder": 1
 },
 {
  "slug": "27sg_katseye",
  "title": "KATSEYE: THE WILDWORLD TOUR",
  "img": {
   "src": "/__l5e/assets-v1/99a192ba-bc18-4513-a858-2aaf31c9165d/27sg_katseye_9ac4f0414969b6249c0f10599d6fea9a.webp",
   "w": 380,
   "h": 200
  },
  "label": "10 Feb 2027 (Wed.)",
  "start": "2027-02-10",
  "end": "2027-02-10",
  "venues": [
   "Singapore Indoor Stadium"
  ],
  "venueSlugs": [
   "singapore-indoor-stadium"
  ],
  "sessions": [
   {
    "when": "10 Feb 2027 (Wed.) 08:00 pm",
    "name": "KATSEYE: THE WILDWORLD TOUR",
    "status": null
   }
  ],
  "categories": [],
  "latest": true,
  "order": 16,
  "lorder": 13
 },
 {
  "slug": "27sg_maroon5",
  "title": "Maroon 5 Asia 2027 in Singapore",
  "img": {
   "src": "/__l5e/assets-v1/3bb061f3-15e7-4d16-9a5c-2ee273160cea/27sg_maroon5_86a0ae1be2ddc78c97605fe0fc8931af.webp",
   "w": 380,
   "h": 200
  },
  "label": "12 Feb 2027 (Fri.)",
  "start": "2027-02-12",
  "end": "2027-02-12",
  "venues": [
   "National Stadium"
  ],
  "venueSlugs": [
   "national-stadium"
  ],
  "sessions": [
   {
    "when": "12 Feb 2027 (Fri.) 08:00 pm",
    "name": "Maroon 5 Asia 2027 in Singapore",
    "status": null
   }
  ],
  "categories": [],
  "latest": false,
  "order": 17,
  "lorder": 9999
 },
 {
  "slug": "27sg_masiwei",
  "title": "2027马思唯乐透人生巡回演唱会 – 新加坡 2027 MASIWEI THE LOTTERY TOUR - SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/4018cae2-b568-4dcb-9db3-befe74dc7252/27sg_masiwei_1b8b19a980d1044053a557060e49b851.webp",
   "w": 380,
   "h": 200
  },
  "label": "13 Feb 2027 (Sat.)",
  "start": "2027-02-13",
  "end": "2027-02-13",
  "venues": [
   "The Theatre at Mediacorp"
  ],
  "venueSlugs": [],
  "sessions": [],
  "categories": [],
  "latest": true,
  "order": 18,
  "lorder": 2
 },
 {
  "slug": "27sg_freyaskye",
  "title": "Freya Skye - Stars Align Tour in Singapore",
  "img": {
   "src": "/__l5e/assets-v1/c0e2ce02-50ac-4d79-bba4-f9247d7beab2/27sg_freyaskye_c1e2eb7b0d4e32446c4f4006a8ffa2af.webp",
   "w": 380,
   "h": 200
  },
  "label": "14 Feb 2027 (Sun.)",
  "start": "2027-02-14",
  "end": "2027-02-14",
  "venues": [
   "Capitol Theatre"
  ],
  "venueSlugs": [
   "capitol-theatre"
  ],
  "sessions": [
   {
    "when": "14 Feb 2027 (Sun.) 08:00 pm",
    "name": "Freya Skye - Stars Align Tour in Singapore",
    "status": null
   }
  ],
  "categories": [],
  "latest": true,
  "order": 19,
  "lorder": 21
 },
 {
  "slug": "27sg_damienrice",
  "title": "Damien Rice “O” 25th Anniversary Tour",
  "img": {
   "src": "/__l5e/assets-v1/bca7f9b4-7247-4b9f-a590-b0b196825edd/27sg_damienrice_fa0fac52f57894c2bc715d8f0da5f5c2.webp",
   "w": 380,
   "h": 200
  },
  "label": "16 Feb 2027 (Tue.) ~ 17 Feb 2027 (Wed.)",
  "start": "2027-02-16",
  "end": "2027-02-17",
  "venues": [
   "Capitol Theatre"
  ],
  "venueSlugs": [
   "capitol-theatre"
  ],
  "sessions": [
   {
    "when": "16 Feb 2027 (Tue.) 08:00 pm",
    "name": "Damien Rice “O” 25th Anniversary Tour",
    "status": null
   },
   {
    "when": "17 Feb 2027 (Wed.) 08:00 pm",
    "name": "Damien Rice “O” 25th Anniversary Tour",
    "status": null
   }
  ],
  "categories": [],
  "latest": true,
  "order": 20,
  "lorder": 18
 },
 {
  "slug": "27sg_akmu",
  "title": "AKMU ASIA TOUR 2027  [AKDONGDEUL] IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/265b1ec5-b452-493e-acc3-08496ecc975a/27sg_akmu_ab1944dd1a0a2c44af4a64af1d5bf40b.webp",
   "w": 380,
   "h": 200
  },
  "label": "19 Feb 2027 (Fri.)",
  "start": "2027-02-19",
  "end": "2027-02-19",
  "venues": [
   "The Star Performing Arts Centre | Star Theatre"
  ],
  "venueSlugs": [
   "the-star-performing-arts-centre-star-theatre"
  ],
  "sessions": [
   {
    "when": "19 Feb 2027 (Fri.) 08:00 pm",
    "name": "AKMU ASIA TOUR 2027  [AKDONGDEUL] IN SINGAPORE",
    "status": null
   }
  ],
  "categories": [],
  "latest": false,
  "order": 21,
  "lorder": 9999
 },
 {
  "slug": "27sg_tiffany",
  "title": "Tiffany: 40th Anniversary Greatest Hits – Live in Singapore",
  "img": {
   "src": "/__l5e/assets-v1/8cc07a0d-d71e-4010-94d7-1a9304965ae3/27sg_tiffany_f074969605fded35dec8677b986cc406.webp",
   "w": 380,
   "h": 200
  },
  "label": "19 Feb 2027 (Fri.)",
  "start": "2027-02-19",
  "end": "2027-02-19",
  "venues": [
   "Festive Arts Theatre @ Our Tampines Hub"
  ],
  "venueSlugs": [],
  "sessions": [],
  "categories": [],
  "latest": true,
  "order": 22,
  "lorder": 8
 },
 {
  "slug": "27sg_yoasobi",
  "title": "YOASOBI 11-CITY ASIA-OCEANIA TOUR 2026-2027 超惑星 “SUPER PLANET” in Singapore",
  "img": {
   "src": "/__l5e/assets-v1/22ec1138-267a-478a-9563-57c7fdc93f93/27sg_yoasobi_251edffdf70886d340ed535d51b59650.webp",
   "w": 380,
   "h": 200
  },
  "label": "20 Feb 2027 (Sat.)",
  "start": "2027-02-20",
  "end": "2027-02-20",
  "venues": [
   "National Stadium"
  ],
  "venueSlugs": [
   "national-stadium"
  ],
  "sessions": [
   {
    "when": "20 Feb 2027 (Sat.) 07:00 pm",
    "name": "YOASOBI 11-CITY ASIA-OCEANIA TOUR 2026-2027 超惑星 “SUPER PLANET” in Singapore",
    "status": null
   }
  ],
  "categories": [],
  "latest": false,
  "order": 23,
  "lorder": 9999
 },
 {
  "slug": "27sg_classics",
  "title": "葉麗儀 × 陳潔靈《Timeless Classics 盛世经典演唱会》新加坡站",
  "img": {
   "src": "/__l5e/assets-v1/80395d88-7003-4085-83a4-61551d52ae6b/27sg_classics_35105a63c7a13b6deab81de4b082e1e8.webp",
   "w": 380,
   "h": 200
  },
  "label": "21 Feb 2027 (Sun.)",
  "start": "2027-02-21",
  "end": "2027-02-21",
  "venues": [
   "Esplanade Theatre"
  ],
  "venueSlugs": [
   "esplanade-theatre"
  ],
  "sessions": [
   {
    "when": "21 Feb 2027 (Sun.) 08:00 pm",
    "name": "葉麗儀 × 陳潔靈《Timeless Classics 盛世经典演唱会》新加坡站",
    "status": null
   }
  ],
  "categories": [],
  "latest": true,
  "order": 25,
  "lorder": 6
 },
 {
  "slug": "27sg_tokisen",
  "title": "CHO TOKIMEKI♡SENDENBU “FOREVER WITH YOU” TOKISEN ASIA TOUR 2027 IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/d3115cb8-a612-40cc-9379-be537a3d89fe/27sg_tokisen_2b8ee73642cb10a74190917ac922da76.webp",
   "w": 380,
   "h": 200
  },
  "label": "21 Feb 2027 (Sun.)",
  "start": "2027-02-21",
  "end": "2027-02-21",
  "venues": [
   "School Of The Arts Singapore (SOTA) Drama Theatre"
  ],
  "venueSlugs": [
   "school-of-the-arts-singapore-sota-drama-theatre"
  ],
  "sessions": [
   {
    "when": "21 Feb 2027 (Sun.) 06:30 pm",
    "name": "CHO TOKIMEKI♡SENDENBU “FOREVER WITH YOU” TOKISEN ASIA TOUR 2027 IN SINGAPORE",
    "status": null
   }
  ],
  "categories": [],
  "latest": false,
  "order": 24,
  "lorder": 9999
 },
 {
  "slug": "27sg_milet",
  "title": "milet ASIA TOUR 2027 in SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/97f647fd-507b-4ad2-b722-e41de7593eab/27sg_milet_8686d8f9f75910f344c052ac7fed01b8.webp",
   "w": 380,
   "h": 200
  },
  "label": "27 Feb 2027 (Sat.)",
  "start": "2027-02-27",
  "end": "2027-02-27",
  "venues": [
   "The Star Performing Arts Centre | Star Theatre"
  ],
  "venueSlugs": [
   "the-star-performing-arts-centre-star-theatre"
  ],
  "sessions": [
   {
    "when": "27 Feb 2027 (Sat.) 08:00 pm",
    "name": "milet ASIA TOUR 2027 in SINGAPORE",
    "status": null
   }
  ],
  "categories": [],
  "latest": false,
  "order": 26,
  "lorder": 9999
 },
 {
  "slug": "27sg_minami",
  "title": "Minami \"Timesick Traveler 2027\" Asia Tour in Singapore",
  "img": {
   "src": "/__l5e/assets-v1/fbda3398-1f37-433a-b15a-2d30df42eeaf/27sg_minami_2cc6db2732e18ce37faf4085dd78225d.webp",
   "w": 380,
   "h": 200
  },
  "label": "05 Mar 2027 (Fri.)",
  "start": "2027-03-05",
  "end": "2027-03-05",
  "venues": [
   "The Theatre at Mediacorp"
  ],
  "venueSlugs": [],
  "sessions": [],
  "categories": [],
  "latest": true,
  "order": 9999,
  "lorder": 4
 },
 {
  "slug": "27sg_straykids",
  "title": "Stray Kids World Tour < RUN IT SINGAPORE >",
  "img": {
   "src": "/__l5e/assets-v1/5d981dca-2dc7-4feb-9920-060f3fb0caee/27sg_straykids_22fc892fd35eade9b4de122c3a2d5b22.webp",
   "w": 380,
   "h": 200
  },
  "label": "06 Mar 2027 (Sat.) ~ 07 Mar 2027 (Sun.)",
  "start": "2027-03-06",
  "end": "2027-03-07",
  "venues": [
   "Singapore Indoor Stadium"
  ],
  "venueSlugs": [
   "singapore-indoor-stadium"
  ],
  "sessions": [
   {
    "when": "06 Mar 2027 (Sat.) 06:00 pm",
    "name": "Stray Kids World Tour < RUN IT SINGAPORE >",
    "status": null
   },
   {
    "when": "07 Mar 2027 (Sun.) 06:00 pm",
    "name": "Stray Kids World Tour < RUN IT SINGAPORE >",
    "status": null
   }
  ],
  "categories": [],
  "latest": false,
  "order": 9999,
  "lorder": 9999
 },
 {
  "slug": "27sg_doi",
  "title": "Disney On Ice presents Let's Dance!",
  "img": {
   "src": "/__l5e/assets-v1/019172fa-e25d-42f2-95a3-482745859afe/27sg_doi_491e913c7f6d1dcb47915f1fae73ccc1.webp",
   "w": 380,
   "h": 200
  },
  "label": "13 Mar 2027 (Sat.) ~ 21 Mar 2027 (Sun.)",
  "start": "2027-03-13",
  "end": "2027-03-21",
  "venues": [
   "Singapore Indoor Stadium"
  ],
  "venueSlugs": [
   "singapore-indoor-stadium"
  ],
  "sessions": [
   {
    "when": "13 Mar 2027 (Sat.) 10:30 am",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "13 Mar 2027 (Sat.) 02:30 pm",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "13 Mar 2027 (Sat.) 06:30 pm",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "14 Mar 2027 (Sun.) 10:30 am",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "14 Mar 2027 (Sun.) 02:30 pm",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "14 Mar 2027 (Sun.) 06:30 pm",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "18 Mar 2027 (Thu.) 02:30 pm",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "18 Mar 2027 (Thu.) 06:30 pm",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "19 Mar 2027 (Fri.) 02:30 pm",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "19 Mar 2027 (Fri.) 06:30 pm",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "20 Mar 2027 (Sat.) 10:30 am",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "20 Mar 2027 (Sat.) 02:30 pm",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "20 Mar 2027 (Sat.) 06:30 pm",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "21 Mar 2027 (Sun.) 10:30 am",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   },
   {
    "when": "21 Mar 2027 (Sun.) 02:30 pm",
    "name": "Disney On Ice presents Let's Dance!",
    "status": null
   }
  ],
  "categories": [
   "family-entertainment"
  ],
  "latest": true,
  "order": 9999,
  "lorder": 10
 },
 {
  "slug": "27sg_enhypen",
  "title": "2027 ENHYPEN WORLD TOUR 'BLOOD SAGA' IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/4ee59439-9dea-4623-8e68-6b282211f300/27sg_enhypen_1514409d8801a50f7191c2271fa9fb69.webp",
   "w": 380,
   "h": 200
  },
  "label": "14 Mar 2027 (Sun.)",
  "start": "2027-03-14",
  "end": "2027-03-14",
  "venues": [
   "National Stadium"
  ],
  "venueSlugs": [
   "national-stadium"
  ],
  "sessions": [
   {
    "when": "14 Mar 2027 (Sun.) 07:00 pm",
    "name": "2027 ENHYPEN WORLD TOUR 'BLOOD SAGA' IN SINGAPORE",
    "status": null
   }
  ],
  "categories": [],
  "latest": false,
  "order": 9999,
  "lorder": 9999
 },
 {
  "slug": "27sg_yoshihiro",
  "title": "Yoshihiro Kondo Piano Recital Singapore 2027",
  "img": {
   "src": "/__l5e/assets-v1/41dff56f-b151-4c6c-8325-2ac265630dba/27sg_yoshihiro_1fbd2dfbdb324225f3bf8ff64486be9d.webp",
   "w": 380,
   "h": 200
  },
  "label": "14 Mar 2027 (Sun.)",
  "start": "2027-03-14",
  "end": "2027-03-14",
  "venues": [
   "Victoria Concert Hall"
  ],
  "venueSlugs": [
   "victoria-concert-hall"
  ],
  "sessions": [
   {
    "when": "14 Mar 2027 (Sun.) 07:00 pm",
    "name": "Yoshihiro Kondo Piano Recital Singapore 2027",
    "status": null
   }
  ],
  "categories": [],
  "latest": false,
  "order": 9999,
  "lorder": 9999
 },
 {
  "slug": "27sg_m2m",
  "title": "M2M: The TWO Tour 2027 – Singapore",
  "img": {
   "src": "/__l5e/assets-v1/2094b6fe-5c93-423e-a98f-609b6d191d62/27sg_m2m_0644aba8b9b7e7a03887dcae900bc830.webp",
   "w": 380,
   "h": 200
  },
  "label": "27 Mar 2027 (Sat.)",
  "start": "2027-03-27",
  "end": "2027-03-27",
  "venues": [
   "The Theatre at Mediacorp"
  ],
  "venueSlugs": [],
  "sessions": [],
  "categories": [],
  "latest": true,
  "order": 9999,
  "lorder": 16
 },
 {
  "slug": "27sg_jasonleong",
  "title": "In Laughing Memory",
  "img": {
   "src": "/__l5e/assets-v1/691b9e36-8d78-430f-b82d-842e07c79ea4/27sg_jasonleong_7e72e0f8241b897bd86aea6ad5e489a3.webp",
   "w": 380,
   "h": 200
  },
  "label": "03 Apr 2027 (Sat.)",
  "start": "2027-04-03",
  "end": "2027-04-03",
  "venues": [
   "Esplanade Theatre"
  ],
  "venueSlugs": [
   "esplanade-theatre"
  ],
  "sessions": [
   {
    "when": "03 Apr 2027 (Sat.) 08:00 pm",
    "name": "In Laughing Memory",
    "status": null
   }
  ],
  "categories": [
   "arts-theatre-comedy"
  ],
  "latest": true,
  "order": 9999,
  "lorder": 7
 },
 {
  "slug": "27sg_bbdb",
  "title": "beabadoobee: The Powerlines Tour in Singapore",
  "img": {
   "src": "/__l5e/assets-v1/2430c696-058d-4fb6-b2ec-b516299bf04e/27sg_bbdb_c6ff046226fae54636acb744c7783010.webp",
   "w": 380,
   "h": 200
  },
  "label": "04 Apr 2027 (Sun.)",
  "start": "2027-04-04",
  "end": "2027-04-04",
  "venues": [
   "Singapore Indoor Stadium"
  ],
  "venueSlugs": [],
  "sessions": [],
  "categories": [],
  "latest": true,
  "order": 9999,
  "lorder": 20
 },
 {
  "slug": "27sg_brunomars",
  "title": "Bruno Mars - The Romantic Tour",
  "img": {
   "src": "/__l5e/assets-v1/8e4d275f-b026-4371-bdce-898ced086325/27sg_brunomars_e5cba1fbfb8bd004c56e21006c3ba5a6.webp",
   "w": 380,
   "h": 200
  },
  "label": "13 Apr 2027 (Tue.) ~ 18 Apr 2027 (Sun.)",
  "start": "2027-04-13",
  "end": "2027-04-18",
  "venues": [
   "National Stadium"
  ],
  "venueSlugs": [
   "national-stadium"
  ],
  "sessions": [
   {
    "when": "13 Apr 2027 (Tue.) 08:00 pm",
    "name": "Bruno Mars - The Romantic Tour",
    "status": null
   },
   {
    "when": "14 Apr 2027 (Wed.) 08:00 pm",
    "name": "Bruno Mars - The Romantic Tour",
    "status": null
   },
   {
    "when": "17 Apr 2027 (Sat.) 08:00 pm",
    "name": "Bruno Mars - The Romantic Tour",
    "status": null
   },
   {
    "when": "18 Apr 2027 (Sun.) 08:00 pm",
    "name": "Bruno Mars - The Romantic Tour",
    "status": null
   }
  ],
  "categories": [],
  "latest": false,
  "order": 9999,
  "lorder": 9999
 },
 {
  "slug": "27sg_yellowcard",
  "title": "YELLOWCARD LIVE IN SINGAPORE",
  "img": {
   "src": "/__l5e/assets-v1/6d175ce2-550a-4e23-8f9f-5a63894601d3/27sg_yellowcard_838bf2a948c9e53661eb72999b1f9191.webp",
   "w": 380,
   "h": 200
  },
  "label": "20 Apr 2027 (Tue.)",
  "start": "2027-04-20",
  "end": "2027-04-20",
  "venues": [
   "Star Theatre"
  ],
  "venueSlugs": [
   "the-star-performing-arts-centre-star-theatre"
  ],
  "sessions": [
   {
    "when": "20 Apr 2027 (Tue.) 08:00 pm",
    "name": "YELLOWCARD LIVE IN SINGAPORE",
    "status": null
   }
  ],
  "categories": [],
  "latest": true,
  "order": 9999,
  "lorder": 5
 },
 {
  "slug": "27sg_mothersday",
  "title": "世上只有妈妈好演唱会 - 新加坡站",
  "img": {
   "src": "/__l5e/assets-v1/a40d51ac-cba3-4e0e-88a3-087d78afcfd1/27sg_mothersday_b3889b6fc588b6386859052b1156651c.webp",
   "w": 380,
   "h": 200
  },
  "label": "08 May 2027 (Sat.)",
  "start": "2027-05-08",
  "end": "2027-05-08",
  "venues": [
   "Resorts World Convention Centre"
  ],
  "venueSlugs": [],
  "sessions": [],
  "categories": [],
  "latest": true,
  "order": 9999,
  "lorder": 9
 },
 {
  "slug": "27sg_torikelly",
  "title": "Tori Kelly - God Must Really Love Me World Tour",
  "img": {
   "src": "/__l5e/assets-v1/83e42785-4c9c-4eb3-9313-5c760fc45217/27sg_torikelly_3a62098c70b9c4b66e8a09dda1dadc0c.webp",
   "w": 380,
   "h": 200
  },
  "label": "08 Jun 2027 (Tue.)",
  "start": "2027-06-08",
  "end": "2027-06-08",
  "venues": [
   "The Theatre at Mediacorp"
  ],
  "venueSlugs": [],
  "sessions": [],
  "categories": [],
  "latest": true,
  "order": 9999,
  "lorder": 11
 }
];

export const CATEGORIES: Category[] = [
 {
  "slug": "concerts",
  "title": "Concerts",
  "img": {
   "src": "/__l5e/assets-v1/0487eb0d-e1e4-4ffd-97dd-2d39f11607d2/image_58fb6bf8180383e1826b71593572f47c.webp",
   "w": 380,
   "h": 250
  },
  "banner": {
   "src": "/__l5e/assets-v1/f334e04f-0e30-4547-b4b6-db33092cec32/banner_3ae81c6d989f0ce4f182648be75139f4.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/b48bc45a-7320-4b02-99a3-447731383ce8/mobile_cc7e417a33987f90139c5033c116906d.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "slug": "sports",
  "title": "Sports",
  "img": {
   "src": "/__l5e/assets-v1/44bc270c-4bec-4432-bd56-67e681172303/image_dca0a421ee65ac8d01b2561f14d17bdb.webp",
   "w": 380,
   "h": 250
  },
  "banner": {
   "src": "/__l5e/assets-v1/dc9efcf2-6bac-4826-9f1d-f7a561eade42/banner_802b312dbe9dfafee83bb8aaefe8bbe4.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/76530e9b-3789-4aa3-8eb7-3c63a25f4f88/mobile_454b1d976c3c41ac0b87111b458203c1.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "slug": "arts-theatre-comedy",
  "title": "Arts, Theatre & Comedy",
  "img": {
   "src": "/__l5e/assets-v1/3546a942-3f48-400d-8e6d-5c0e684d77aa/image_e3815186b8c79ef7a13922dda9de4c60.webp",
   "w": 380,
   "h": 250
  },
  "banner": {
   "src": "/__l5e/assets-v1/0c368cbc-f150-4133-8177-824b0ad3ad06/banner_b6f76bd8e6e4e12ec06aa50cb16e4dda.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/61c76150-507e-45a9-b267-d1ee8253d475/mobile_fc37b85f100d0c3760697a4b151d4cc9.webp",
   "w": 380,
   "h": 200
  }
 },
 {
  "slug": "family-entertainment",
  "title": "Family Entertainment",
  "img": {
   "src": "/__l5e/assets-v1/ee8c3ae8-7e36-4818-8c74-b6b946c474d1/image_2c00c0c3a1c6f86c9c2d41266cfd3a64.webp",
   "w": 380,
   "h": 250
  },
  "banner": {
   "src": "/__l5e/assets-v1/c6e21acc-9d40-4e7c-80db-3e222055fb0a/banner_f0b1dd3ac71b10425416cdd48dfe14f9.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/f2312a12-c179-436a-a3fd-47bbf8672dd6/mobile_48b98c42f9933607db2499e8c740d066.webp",
   "w": 380,
   "h": 200
  }
 }
];

export const VENUES: Venue[] = [
 {
  "slug": "apex-expo",
  "title": "Apex @ EXPO",
  "img": {
   "src": "/__l5e/assets-v1/65052ae1-1df5-4dca-95af-563c13f64324/image_922f962bb22debf0ed245d4119ac4a94.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/925423e4-5c4b-45ae-a47e-fa06527caa45/banner_43aa237ea84eea182762b2c619a9cdf0.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/ab40ca2b-4f4f-4129-aa59-5eb7a2d9b820/mobile_2a7e664120eccc567c728f72c18e5928.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong><strong><span style=\"color: #0000ff;\"><span>1 Expo Drive<br/>Singapore 486150</span></span><br/></strong></strong> <p><span>Introducing Apex @ EXPO, a next-generation, versatile venue designed for large-scale immersive experiences, with a scalable capacity of up to 9,000 attendees. Designed around a plug and play concept, and equipped with modular staging and seating alongside professional grade production capabilities – including state of the art audio visual, lighting and digital technologies – the space supports high impact experiences across a wide spectrum of events, from large scale conferences to live concerts and performances.</span></p> <strong><br/><br/></strong></div> </div>"
 },
 {
  "slug": "national-stadium",
  "title": "National Stadium",
  "img": {
   "src": "/__l5e/assets-v1/afb985b6-2769-460e-9582-b3a49dac41d1/image_50819ae078f604ae8861ef012bd371fc.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/546b963a-9a27-4bee-909a-369dbdc41df1/banner_6f08cf9387f47abcc820658996aaf931.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/2629966e-9277-4b6b-805b-51db550a737b/mobile_c4deca73c2159c5236403dc4088338ce.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span style=\"color: #0000ff;\"><strong>1 Stadium Drive <br/></strong></span><span><span style=\"color: #0000ff;\"><strong>Singapore , 397629</strong></span><br/></span><br/>Opened in June 2014, the National Stadium is the pride of the nation providing spectators a stunning view of the Singapore city skyline.</div> <div style=\"text-align: center;\">The 55,000 capacity National Stadium has a retractable seating capability making it the only stadium in the world able to host a multitude of events such as rugby, cricket, football, athletics, concerts, family entertainment shows, national and community events.</div> </div>"
 },
 {
  "slug": "singapore-indoor-stadium",
  "title": "Singapore Indoor Stadium",
  "img": {
   "src": "/__l5e/assets-v1/537d2e1f-2873-48bc-bbc0-70404b294d71/image_9fdc9fcb3412c77fea4c2c36b10e07b9.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/b4a70b03-99d3-4993-b61c-c1821eef86cb/banner_af6c44d1aba9253c5113b85901dd4937.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/6181e610-d450-44ef-be43-31540a34f5bb/mobile_140c26489331b7dd2b87561a7d74d56c.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span><span style=\"color: #0000ff;\"><strong>2 Stadium Walk</strong></span><br/><span><span style=\"color: #0000ff;\"><strong>Singapore, 397691</strong></span><br/></span><br/>The iconic Indoor Stadium has hosted a wide variety of sports and entertainment events, including Western and Asian superstars, family entertainment, award shows, sports matches and other large-scale events. It offers world-class technical facilities and a flexible configuration that scales for audiences from 4,000 to 12,000 spectators. </span></div> </div>"
 },
 {
  "slug": "the-star-performing-arts-centre-star-theatre",
  "title": "The Star Performing Arts Centre | Star Theatre",
  "img": {
   "src": "/__l5e/assets-v1/e637a3e5-90fa-4db9-b146-e10e44629102/image_155829ba6ef9fa9cb0472ab4f12c4ef9.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/5ebeaabb-c2d1-4010-86d8-554f648831a3/banner_e2255179d7223ab5f9db4049c49b8378.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/bf758f97-ad98-4c35-b266-f92614469cb7/mobile_593fd0ff3e553a5481fc35829715f771.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong><span style=\"color: #0000ff;\">1 Vista Exchange Green</span></strong><br/><strong><span style=\"color: #0000ff;\">Singapore, 138617</span></strong><br/><br/>The key venue of The Star Performing Arts Centre, The Star Theatre is fitted with high-end audio, video and production lighting systems for an exceptional audio-visual experience. It heightens your enjoyment of a wide range of amplified music and speech events, as well as large-scale musical theatre and dance performances.</div> <div style=\"text-align: center;\">Featuring a traditional horseshoe shape, this auditorium offers custom-designed seating, including stalls and two circle levels. The last row of seats at the upper circle level is just 56 metres from the stage, creating an intimate ambience for this grand 5,000-seat venue.</div> <div style=\"text-align: center;\">Theatre sightlines are maximised and acoustics are designed for complete audience enjoyment. Imagine the crisp clarity of speeches in an auditorium supported by the audio system of studio recordings with ‘live’ broadcast quality.</div> <div style=\"text-align: center;\">The excellent back-of-house facility will also pamper artistes and the technical crew. They will enjoy a comprehensive suite of services on and off stage at the Reception Room and other dressing room facilities.</div> </div>"
 },
 {
  "slug": "capitol-theatre",
  "title": "Capitol Theatre",
  "img": {
   "src": "/__l5e/assets-v1/11fd4ae4-6344-4d84-a343-34881f7b5983/image_08f7f82dd2cea01d8a705d7001a858f1.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/23e3b5e7-6699-4b2d-a443-e3d56e1f73b3/banner_14f8de4cd9c1187e80d7fadcc268bf31.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/38601030-e89c-4552-9c77-6b0b51c465c9/mobile_f527317dc915a558cd8bcaf6615f23f8.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">11 Stamford Road, Capitol Piazza<br/>Singapore, 178884</strong><br/><br/></div> <div style=\"text-align: center;\"> <p style=\"text-align: left;\">The multi-functional space boasts one of the largest single screens in the region and an advanced rotational floor system that can transform the interior from a 1,000-seat configuration to a flat floor, and multiple seating arrangements in between, in under eight minutes. </p> <p style=\"text-align: left;\"><strong>Interesting Facts about Capitol Theatre</strong><br/> • Capitol Theatre was built in 1929 by M.A. Namazie, an early Singapore pioneer of Persian origin.<br/> • The Grand Dame, as it is fondly known, was the Republic’s first cinema and considered one of the finest cinemas of its time. It opened on 22 May 1930 with the musical comedy <i>Rio Rita</i>.<br/> • Spanning some 2,100 sq m, the theatre was designed by British architects P.H. Kys and F. Dowdeswell, who drew inspiration from the seating, lighting and plan of the Roxy Theatre in New York.<br/> • Before the Japanese Occupation, it was requisitioned by the British as a food depot and to screen films to boost morale. During the Occupation, in 1942, the Japanese took it over and renamed it Kyoei Gekkyo. After a few months, Western films were banned and it screened only Japanese or propaganda films.<br/> • The building’s façade was severely damaged by an explosion in 1944.<br/> • The theatre was sold to Shaw Organisation after World War II, but was acquired by the Singapore government for conservation in 1987, although Shaw continued to lease the building.<br/> • Capitol Theatre screened its last movie, <i>Soldier</i>, on 29 December 1998, and closed the next day.<br/> • It reopened on 19 May 2015 after a 17-year hiatus – including a four-year refurbishment – with the world premiere of <i>Singapura: The Musical</i>.<br/> • It now boasts both cinematic and theatrical capabilities, and is fitted with one of the largest single screens in the region. Direct ground-floor access also means that it is able to host red-carpet events, and was where <i>Crazy Rich Asians</i> made its Singapore debut.<br/> • The venue has 1,000 seats, but a rotational floor system means the area can be transformed into a flat floor in under eight minutes, lending itself to a variety of events, including weddings, conferences and galas.<br/> • Care has been taken to retain aspects of the theatre’s neoclassical design, including the Pegasus panels flanking the stage, the zodiac decoration on the dome ceiling, and the Art Deco detailing of the Capitol Theatre sign.</p> </div> </div>"
 },
 {
  "slug": "esplanade-theatre",
  "title": "Esplanade Theatre",
  "img": {
   "src": "/__l5e/assets-v1/17841842-8d21-4528-8f08-c8012f5475b7/image_5edb916f6355fdaf98f6031182fd532c.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/b1e1aac6-3ede-4d18-8f15-9eb08bbd18af/banner_df8e16339ba38ab8adda1fe58ae66117.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": null,
  "about": "<div> <div style=\"text-align: center;\"><strong><span style=\"color: #0000ff;\">1 Esplanade Drive</span></strong><br/><strong><span style=\"color: #0000ff;\">Singapore, 038981</span></strong><br/><br/>The 1,950-seat theatre is modelled on traditional horseshoe-shaped performance arenas, creating an intimate space that draws the audience and artists on stage closer together. The audience area comprises four levels of seats that face Singapore's largest performance stage, designed for the presentation of Asian and Western performing arts as well as multi-media presentations. The Theatre features an adjustable proscenium arch, two accompanying full-sized ancillary stages that allow for swift changes, a 30m-high fly tower and an adjustable orchestra pit that can hold up to 100 musicians.</div> <div><br/>Suitable uses:</div> <ul style=\"list-style-type: disc;\"> <li> <div>Musicals and operas</div> </li> <li> <div>Dance and music performances</div> </li> <li> <div>Dramas</div> </li> <li> <div>Film screenings</div> </li> <li> <div>Seminars / conferences / product launches</div> </li> <li> <div>Award ceremonies</div> </li> </ul> </div>"
 },
 {
  "slug": "gateway-theatre-main-theatre-",
  "title": "Gateway Theatre (Main Theatre)",
  "img": {
   "src": "/__l5e/assets-v1/0fa89585-75b8-422a-b22c-5c77bef12608/image_fa45e9f53333afc475063c6b6cbb81d5.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/9acf3f08-af8d-41da-944e-b763e05665c3/banner_d8d2ea516065f3801de619f540e650d3.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/ad0fc0b9-0050-48b4-9d1d-cafd0bd44575/mobile_b5b15b60ca13fcb611a54a38003af804.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <p>Gateway Theatre is a multi-theatre venue in Bukit Merah Central. It is a creative arts space that promotes made-in-Singapore works and talents of all cultures, while developing an appreciation of the arts in Singapore. </p> <div style=\"text-align: center;\"><span style=\"color: #0000ff;\"><strong>3615 Jalan Bukit Merah</strong></span><br/><span style=\"color: #0000ff;\"><strong>Singapore, 159461</strong></span><br/><br/>Gateway Theatre's two largest venues are the 922-seat main Theatre and the 207-seat Black Box. Within the building are two studio spaces for multi-purpose use, an outdoor Sky Garden and small balcony gardens for open-air performances.</div> <div style=\"text-align: center;\">Originally used for movie screenings in the 1980’s, the main Theatre is now the prime space and heart of Gateway Theatre for arts and other performances. The intimate two-tiered theatre is fully equipped with a 12m x 6.75m LED wall and an array of visual, audio and lighting systems that can meet the needs of various art genres. It’s also great for product launches, conferences, film screenings or lectures.</div> </div>"
 },
 {
  "slug": "esplanade-concert-hall",
  "title": "Esplanade Concert Hall",
  "img": {
   "src": "/__l5e/assets-v1/a05b0d79-3f83-4d5d-bcbc-c4041c3af0ca/image_a46d3d870bc06fbbab14435bcef48cb3.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/20db4bc5-53aa-4265-b61f-644a8c642659/banner_eaebf96a3cdd2232da0d32dd102d31ae.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/991880fd-a677-40a6-b66c-183394f07f47/mobile_e070d18538a788130e277cf97ad09911.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span><strong><span style=\"color: #0000ff;\">1 Esplanade Drive</span></strong><br/><strong><span style=\"color: #0000ff;\">Singapore, 038981</span></strong><br/><br/>The Concert Hall is Esplanade's crown jewel, which seats 1,630 and another 197 in the gallery. Chosen by Hamburg-based building data company Emporis in 2014 as one of the 15 most beautiful concert halls in the world, the hall boasts superb acoustics. It is one of only five such halls in the world with similar state-of-the-art features, which include reverberation chambers and an acoustic canopy that adapts the hall for different musical performances, producing optimum sound at every concert.</span></div> </div>"
 },
 {
  "slug": "esplanade-recital-studio",
  "title": "Esplanade Recital Studio",
  "img": {
   "src": "/__l5e/assets-v1/8d781e30-5ef6-4eb1-ba42-fdcc778a842e/image_6f4a9d4a6577da106e499170f989705c.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/56eca098-65ce-404e-950a-d678dfda10ae/banner_446fa302a6887cbeccda1fe3247c13a8.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/93ff2013-ca1b-4297-8657-9ca2d8a9a110/mobile_dc4a61cbf6f322ee9f0bbad45cc426e8.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">1 Esplanade Drive<br/>Singapore, 038981</strong><br/><br/></div> <div style=\"text-align: left;\"> <p style=\"text-align: left;\">The fan-shaped 245-seat Recital Studio is ideal for performances, from chamber music and solo recitals to amplified concerts. In addition to its timber flooring, the studio's wall and ceiling furnishes are specially designed to ensure superb acoustics.</p> <p style=\"text-align: left;\">Suitable uses:<br/> • Chamber music<br/> • Solo recitals<br/> • Amplified performances<br/> • Film screenings<br/> • Seminars / conferences / product launches</p> </div> </div>"
 },
 {
  "slug": "school-of-the-arts-singapore-sota-studio-theatre",
  "title": "School of the Arts Singapore (SOTA) | Studio Theatre",
  "img": {
   "src": "/__l5e/assets-v1/b306d0a9-2d45-4811-bbf3-6a0a241390be/image_9245232b082f1e8204c9294e235bdd56.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/3308f601-7efe-4873-8d6a-39782ff34857/banner_f1e7ed88ca61ba6949199c1577e8b03a.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/ad021477-da40-426e-808f-03897eab3aae/mobile_6a2f6a9f8fb066f8fafd7a24cf4a03a3.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">1 Zubir Said Drive<br/> Singapore, 227968</strong><br/> </div> <div> <h3><strong>Artistic</strong></h3> <p>The interiors - a textured material palette of matt black off-form concrete walls with highlights of blackened steel along the balustrades - exudes a sense of raw aesthetics that incites the imagination and evokes creative self-expression.</p> <h3><strong>Customised</strong></h3> <p>A combination of 200-person retractable seating unit and additional loose seating offer flexibility for multi-configurational theatre formats.</p> <h3><strong>Box-in-Box</strong></h3> <p>Built using a box-in-box construction, the enclosure of the Studio Theatre is carefully isolated to minimise transmission of structural borne vibration and air borne noise.</p> <h3><strong>Comprehensive</strong></h3> <p>The room is equipped with a complete audio-visual and production lighting infrastructure to facilitate performances in any configuration.A mezzanine gallery all round affords added flexibility for stage production set up while technical access at high level is via a tension wire grid, allowing for safe access to production lighting and scenery rigging without the use of ladders.</p> </div> </div>"
 },
 {
  "slug": "scape-the-ground-theatre",
  "title": "SCAPE | The Ground Theatre",
  "img": {
   "src": "/__l5e/assets-v1/254f0589-5555-4071-95a0-acdf15a73715/image_1d54f36256f42dcbd99cd2410a83055b.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/6205a603-4a06-4f93-8084-05e7ee57c736/banner_93bcf30a4fad06cecb31fbd37407f6f7.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/37345324-d2e3-4ffe-a219-4b46316fbc93/mobile_d082da3b7dfebd1c53508ce66fac8866.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">2 Orchard Link<br/> Singapore, 237978</strong><br/> </div> <div> <p>One of the largest indoor venues in Orchard Road, *SCAPE The Ground Theatre is perfect for hosting all kinds of events. The grand dame of all our venues, this large-capacity multi-purpose hall has seen parties, music concerts, dance competitions, theatre productions, sporting arenas, seminars, corporate dinners and warehouse sales held within its space. Highly customisable and configurable, how you can make use of The Ground Theatre to suit your needs is only limited by your imagination!</p> </div> </div>"
 },
 {
  "slug": "f1-pit-building",
  "title": "F1 Pit Building",
  "img": {
   "src": "/__l5e/assets-v1/bcdd3dc8-4cc7-4847-80b1-b447123ca1de/image_2df0fe5f08982bd50cd7902d89e99257.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/181b2a7a-4ffb-412f-8249-d173c006ce47/banner_e9cd3135d49590d40b1d264866aef806.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/77e809c0-4f16-40ef-8c7c-c7ae86b162fd/mobile_d22d4743c6cebfd0601e59ccd4811926.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">1 Republic Boulevard<br/> Singapore, 038975</strong></div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\"></strong></div> <div style=\"text-align: center;\"> <p>The Singapore Pit Building was built as a result of the Singapore SingTel Grand Prix. Located at 1 Republic Boulevard, The Pit Building is owned by the Singapore Tourism Board (STB). As the Singapore Grand Prix is only held every September period, The Pit Building is usually vacant before and after the race. Hence, during the non-race period, the 13 areas in the Pit Building is available for rental. These areas includes 9 hospitality suites on the second and third level and 4 garages located at the first floor.</p> </div> </div>"
 },
 {
  "slug": "arena-expo",
  "title": "Arena @ EXPO",
  "img": {
   "src": "/__l5e/assets-v1/538b224e-ab3d-4b48-b4ec-f56e727e75c0/image_b5399dfebf91e52ab37450498f82d256.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/d0dd2227-eb0e-4301-8504-b5304da1c13c/banner_b02a1d87927215a2ebb923437ae2ca69.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/aba780be-896b-4916-b719-8583b4306ad5/mobile_437e1b322018994f27fc3ac009a6f978.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span style=\"color: #0000ff;\"><strong><span>1 Expo Drive<br/>Singapore 486150</span></strong></span><br/> <p><span>Introducing Arena @ EXPO, a versatile concert hall designed to host concerts </span><span>for</span><span><span> </span>up to 6,700 guests, while also catering to a range of events, from business conferences to lifestyle and entertainment programmes. This plug-and-play concert arena features a high-end AV system, powerful acoustics, adaptable seating capacities, versatile stage configurations, and well-equipped backstage facilities to support seamless event execution.</span></p> </div> </div>"
 },
 {
  "slug": "nafa-studio-theatre",
  "title": "NAFA Studio Theatre",
  "img": {
   "src": "/__l5e/assets-v1/0a683261-1881-44f8-98fc-4dacc5d723be/image_cf21dcffd5d9912eecec64d6fb36d546.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/7b60c673-63d7-470e-99e6-8b6e8cfea7e8/banner_9e0da47cee0b2c08a66f64987a45e479.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/9a4556d1-6534-4419-9ad2-1063e0036c8f/mobile_993046a0e03f12983ad59fa1f08795bb.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">151 Bencoolen Street<br/> Singapore, 189656</strong><br/> </div> <div> <p>Established in 1938, the Nanyang Academy of Fine Arts (NAFA) is Singapore’s pioneer arts institution. The academy is known for its rigorous and high-quality curriculum, innovative and practitioners-led teaching approach, diverse artistic creations and community outreach.<br/> <br/> NAFA has nurtured 13 recipients of the Cultural Medallion - Singapore’s highest accolade bestowed on art practitioners who have significantly impacted arts and culture. Another 14 alumni have been presented the Young Artist Award. Many of the academy’s alumni have gone on to make their mark in the professional arts scene in Singapore and abroad.<br/> <br/> The academy offers full-time diploma and degree programmes across three schools: the School of Art and Design comprising 3D Design, Design &amp; Media, Fashion Studies and Fine Art programmes, the School of Music and the School of Arts Management, Dance and Theatre. Diploma courses are aligned with the degree courses offered in partnership with reputable universities in the United Kingdom.<br/> <br/> NAFA’s courses are designed and delivered by experienced art educators and leading industry practitioners. The academic schools regularly review and refine their curriculum to reflect the changing needs of the industry.<br/> <br/> Since 1999, NAFA has received polytechnic-level funding from Singapore’s Ministry of Education. In 2011, NAFA became the first comprehensive arts education institution in Singapore to be awarded the four-year EduTrust certificate from the Council for Private Education (now known as Committee for Private Education). It received its third four-year certification in 2019.<br/> <br/> As an advocate of lifelong learning, NAFA dedicates its effort to developing a greater appreciation of the arts for all ages. The NAFA Arts Preschool (formerly NAFA Arts Kindergarten), is the first arts-themed preschool in Singapore. The School of Young Talents offers weekend courses in art, dance, drama and music to 4- to 18-year-olds. For adults, the Centre for Lifelong Education offers enrichment courses and part-time certificate programmes.<br/> <br/> With a rich heritage, established track record and an unwavering dedication to the highest standards of arts education, NAFA strives to live up to its mission of “inspiring learning and growth through the arts”.</p> </div> </div>"
 },
 {
  "slug": "national-museum-of-singapore",
  "title": "National Museum of Singapore",
  "img": {
   "src": "/__l5e/assets-v1/254b3e3a-0c06-45aa-8c26-dccc506b66d1/image_d6a3711de8d042465326f8b0b5569176.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/50502c7b-6895-4821-9ce5-b3fdd4e79cc7/banner_fbb27d3f88e58e2f8d19e6b6ca3f4b64.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/94dde95e-89e8-47a3-b8f5-e8b05b684b43/mobile_8dfe41269a1449131636125cbfece494.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">93 Stamford Road<br/> Singapore, 178897</strong><br/> </div> <div> <p>Plan your next event or workshop at the National Museum! From our classy Glass Atrium to our state-of-the-art Gallery Theatre, there is a space for every occasion. <br/> ► <a>https://www.nhb.gov.sg/nationalmuseum/visitor-information/nmsquicklinkretailvenuerental/venue-rental</a></p> </div> </div>"
 },
 {
  "slug": "national-library-drama-centre-theatre",
  "title": "National Library | Drama Centre Theatre",
  "img": {
   "src": "/__l5e/assets-v1/2de9b9fc-a8e9-44dc-9782-31aae587c8f3/image_b260b9a8390e9eeb4c0ab9df1023713b.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/ae56accd-07a3-4648-bd04-a0b7c3b85b38/banner_17a73a067642bb9b9b8c20eab9332b78.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/dfae780e-f2d9-4f29-a734-9f6212aad1db/mobile_29b4c1438f28c80ec9138a1bab2c7707.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span style=\"color: #3366ff;\"><strong>100 Victoria Street</strong></span><br/><span style=\"color: #3366ff;\"><strong>Singapore, 188064</strong></span><br/><br/></div> <div style=\"text-align: center;\">Located in the National Library Building, Drama Centre is part of the bustling synergy made up of the surrounding arts facilities, attractions, educational institutions and commercial entities. With a theatre and black box, VIP lounge and function rooms, the performing arts space caters well to mid-sized theatrical productions, as well as talks and exhibitions.</div> <div style=\"text-align: center;\">Built at Fort Canning Park on the site originally for the Singapore Council for Adult Education, Drama Centre was the key platform for local companies starting out in the early 1980s, staging Singapore plays like Lao Jiu, Army Daze and Mail Order Brides.</div> <div style=\"text-align: center;\">The location of Drama Centre in the National Library building creates an unprecedented synergy with the arts facilities, attractions, institutions and the commercial sector to enliven the surrounding area.</div> <div style=\"text-align: center;\">Drama Centre adds to Singapore’s performing arts spaces with its 615-seat proscenium theatre. It also offers an intimate 123-seater black box, VIP lounge and function rooms to meet the diverse demands of today’s arts events – from mid-sized theatrical presentations, to intimate performances, talks and exhibitions.</div> <div style=\"text-align: center;\">Drama Centre, a National Arts Council arts venue, is managed by The Arts House Group.</div> </div>"
 },
 {
  "slug": "school-of-the-arts-singapore-sota-concert-hall",
  "title": "School Of The Arts Singapore (SOTA) Concert Hall",
  "img": {
   "src": "/__l5e/assets-v1/e85fab48-3250-4b27-b390-04f1b855574e/image_a347f6870002dea09ae8d922476498ff.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/7df6aea4-7db9-4994-aaac-210c701aec47/banner_fc1ccfcd017f47d942d2c31908d94a53.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/c0e159e5-08bd-4336-a8c2-7db03c88674b/mobile_c5ef8c71c96805a1e1dbcc34838ad764.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong><span style=\"color: #0000ff;\">1 Zubir Said Drive</span><br/><span style=\"color: #0000ff;\">Singapore, 227968</span><br/><br/>PAR EXCELLENCE</strong></div> <div style=\"text-align: center;\">Designed with a box-in-box construction and crafted using minimal applied interior finishes, the Concert Hall offers exceptional acoustics for classical recitals and choral works.The enclosing upper walls of the Concert Hall are formed out of rhythmic rows of precisely shaped mustard coloured precast concrete pillows, complemented by the warm solid white oak of the splayed inner lower walls that are detailed with finesse to achieve fine acoustics.The auditorium is equipped with comprehensive audio-visual infrastructure and also hosts a dedicated recording room.<br/><br/></div> <div style=\"text-align: center;\"><strong>ADJUSTABLE</strong></div> <div style=\"text-align: center;\">Dependent on concert requirements, fabric banners may be deployed from the ceiling to alter the room reverberation time.A motorised choir stall moves up and down stage, allowing the size of the performance area to be altered.<br/><br/><br/></div> </div>"
 },
 {
  "slug": "school-of-the-arts-singapore-sota-drama-theatre",
  "title": "School Of The Arts Singapore (SOTA) Drama Theatre",
  "img": {
   "src": "/__l5e/assets-v1/5c154c65-f713-458e-bab7-fc977f255e0b/image_67d3c1ad82b134843da7894d2c9b831c.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/a81463c8-70a6-45e5-8012-7f15b2f37a2d/banner_6950a8081552b1733f93afb9be29ea90.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/9f6bbdb3-f60d-4662-941a-c25559c02ef3/mobile_06a03ccaecc45f9942326c3fe74a933c.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <span>Embraced by layered curved walls of steel mesh enclosed panels, the Venetian red interiors of the Drama Theatre is kept animated by the randomly pixelated shades of the fabric seats, emanating a lively atmosphere amid vibrant hues.</span> </div>"
 },
 {
  "slug": "ocbc-arena",
  "title": "OCBC Arena",
  "img": {
   "src": "/__l5e/assets-v1/88a56fd0-89d4-4f76-a90b-db4956eda705/image_18deb53d43cc2ceee2a8bca2ec0ac941.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/5cec5889-6a8d-482f-8f27-9dcc87b85638/banner_8b2c82d9d73db196c4e9b99da3a126ba.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/005143fc-2dbe-41e7-8854-cc56de5f52f9/mobile_2313df8fd54ac19cc5b52a8e8b43d573.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span style=\"color: #3366ff;\"><strong>7 Stadium Drive</strong></span><br/><span style=\"color: #3366ff;\"><strong>Singapore, 397631</strong></span><br/><br/>The OCBC Arena is the proud home of the six National Sports Associations. The facilities at the Singapore Sports Hub are built for multi-purpose usage that includes community/ public usage and elite athletes training. As the various National Sports Associations are progressively commencing their trainings at the respective venues, certain time slots will be closed to the public to accommodate their training sessions.</div> <div style=\"text-align: center;\">For more information, please visit <a>http://www.sportshub.com.sg/Venues/Pages/ocbc-arena.aspx</a></div> </div>"
 },
 {
  "slug": "esplanade-annexe-studio",
  "title": "Esplanade | Annexe Studio",
  "img": {
   "src": "/__l5e/assets-v1/2daee2ca-6548-43b7-bfca-1de483bcf340/image_d10449be9f40d1836567a3fcc7d8b150.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/533f6b19-8c95-40d0-8b59-f2934ae992cd/banner_09b6eb94ebd30ef7f97470d770e03047.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/7de640c4-24d5-47ed-9567-b5c802b34a41/mobile_d47c7aa899aa6a8d4fc048bf1eca5565.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">1 Esplanade Drive<br/> Singapore, 038981</strong><br/> </div> <div> <p>Located next to Esplanade Mall, the Annexe Studio is a raw and flexible two-storey space, suitable for artist residencies and development programmes, rehearsals, workshops and masterclasses. Converted from a dance club, the studio is another versatile performance venue in Esplanade.</p> </div> </div>"
 },
 {
  "slug": "ocbc-aquatic-centre",
  "title": "OCBC Aquatic Centre",
  "img": {
   "src": "/__l5e/assets-v1/e6905e32-d0a4-4588-87f4-f2c34083dc4a/image_af1c69c8897f2d42918063b7d7a941bc.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/dcb16017-ddab-4ad0-92c0-fabe84c0e3c5/banner_288412ff1c8e0f466a50064cde7a927f.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/cc46331b-9e5f-4650-b70b-434601b2057c/mobile_a5a8a7d608e0aebd7f9860571901c848.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> The OCBC Aquatic Centre is ideal for both community use and elite athlete training. As a 3,000 seat world class facility, it is the perfect location to host a variety of community, regional and international competitions.<br/><br/>The OCBC Aquatic Centre is proud to be the home to Singapore Swimming Association and will serve as a host venue for the 28th South East Asian Games 2015.<br/><br/>​Lap swimming is an excellent workout for everyone from the aquatic enthusiast to the occasional swimmer! Regular exercise in an aquatic environment is an ideal way to enjoy the benefits of a training workout programme that will enable you to stay fit, healthy and well. The OCBC Aquatic Centre’s 10 lane competition pool and 8 lane training pool, with its cooler water, is perfect for any swimmer.<br/><br/>Our lap swimming hours will start from 7am to 10pm in the Training Pool. The competition pool will be available on selected days.<br/><br/>For more information, visit <a>http://www.sportshub.com.sg/Venues/Pages/ocbc-aquatic-centre.aspx/Venues/Pages/ocbc-aquatic-centre.aspx</a><a></a> </div>"
 },
 {
  "slug": "suntec-singapore-convention-exhibition-centre",
  "title": "Suntec Singapore Convention & Exhibition Centre",
  "img": {
   "src": "/__l5e/assets-v1/bc55f470-14a5-4e05-b241-1f6ed42cc881/image_4f3f6fddd5bf9fb4afc9383708532ace.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/134a7a5e-83a7-47d8-8142-7b29db73a30a/banner_d22482eda5cd00e54049ff26c3657b6c.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/d9d2e639-7062-4d1f-a906-6003be0aee19/mobile_30eb89134da2e0b04a236ca0151b66fb.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span><strong><span style=\"color: #0000ff;\">1 Raffles Boulevard, Suntec City</span></strong><br/><strong><span style=\"color: #0000ff;\">Singapore, 039593</span></strong><br/><br/>Suntec Singapore is the World’s Leading Meetings &amp; Conference Centre, located at the heart of Asia's most integrated meetings, conventions and exhibitions hub. With great versatility featuring 42,000m² of flexible customisable space, free WiFi, digital signage, an excellent range of culinary choices and a dedicated team of service experts, our </span><a>award-winning</a><span> facility can cater to events from 10 to 10,000 persons.<br/><br/>Only 20 minutes from Changi International Airport, Suntec Singapore is conveniently located in the Central Business District and just minutes from the city's entertainment and cultural attractions. Suntec Singapore offers direct access to 5,200 hotel rooms, 1,000 retail outlets, 300 restaurants, 6 museums and Esplanade - Theatres on the Bay. <br/></span></div> </div>"
 },
 {
  "slug": "victoria-theatre",
  "title": "Victoria Theatre",
  "img": {
   "src": "/__l5e/assets-v1/9f7eb798-05c0-4dc2-9210-e166c344d468/image_8be2f615cc2f80d73dbd69ff464a29f1.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/c89225a1-f559-47eb-a74f-85f62eb5d988/banner_f6f994b4c0b613bdff5f8841eb714533.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/4b27e49c-0f50-4117-aa29-2bc27082ece5/mobile_3eaed4d6725c381d993e6bf2fc22fba7.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span><strong><span style=\"color: #0000ff;\">8 Empress Place</span></strong><br/><strong><span style=\"color: #0000ff;\">Singapore, 179556</span></strong><br/><br/>C</span>onstructed between 1855 and 1862 and originally built as a Town Hall, Victoria Theatre is the older of the two buildings that make up this performing arts venue. The Town Hall was converted into a theatre in 1908 and was renamed Victoria Theatre.</div> <div style=\"text-align: center;\">Victoria Theatre is set in a black box, offering a seating capacity of 614 and the flexibility for the formation of an extended forestage or an orchestra pit when required. When the orchestra pit is in use, the seating capacity is 536. The Theatre is wheelchair accessible in the Stalls area.</div> <div style=\"text-align: center;\">The intimate space features a curved seating plan that “hugs” the stage, bringing the audience closer to performers. Cast iron components were taken from the old Theatre’s chairs and re-purposed into horizontal bands set across the timber walls to improve the acoustics of the space.</div> <div style=\"text-align: center;\">Adjacent to the Theatre is a suite, which can be used as a private hospitality suite or as an extension of the Theatre Main Foyer. Suitable for a maximum of 10 – 15 people, the Theatre Suite is linked to the Theatre via Door 3.</div> </div>"
 },
 {
  "slug": "victoria-concert-hall",
  "title": "Victoria Concert Hall",
  "img": {
   "src": "/__l5e/assets-v1/5d49f4ba-fd68-456e-b5eb-c54e6d5da028/image_ec5778d2764bbf76a3d5c6276b3409b0.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/233c3883-0b02-48b8-a3ed-4fff64f8b7c0/banner_95a860af9215907464a4282a1fbea65e.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/e0b0d2d4-639c-4e35-a3c3-4ba987e0ac72/mobile_44198754fe6497140394a5b1824b8d0c.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span><strong><span style=\"color: #0000ff;\">9 Empress Place</span></strong><br/><strong><span style=\"color: #0000ff;\">Singapore, 179556</span></strong><br/><br/>F</span>irst established in 1862, the Victoria Theatre &amp; Victoria Concert Hall is one of the most recognisable landmarks in Singapore. The heritage building located in the heart of the city’s Civic District contains a 614-seat Theatre and a 673-seat Concert Hall.</div> <div style=\"text-align: center;\">In 2010, the national monument underwent a four-year refurbishment to restore its neo-classical façade while getting new state-of-the-art facilities and amenities. The redevelopment also saw the addition of two smaller rooms for music, dance and theatre rehearsals.</div> <div style=\"text-align: center;\">Having played a role in the country’s history for over 150 years, the Victoria Theatre &amp; Victoria Concert Hall continues to be an exciting mid-sized platform, supporting the growth of Singapore’s arts industry.</div> <div style=\"text-align: center;\">Victoria Theatre &amp; Victoria Concert Hall is managed by Arts House Group.</div> </div>"
 },
 {
  "slug": "national-university-of-singapore-nus-ho-bee-auditorium",
  "title": "National University of Singapore (NUS) | Ho Bee Auditorium",
  "img": {
   "src": "/__l5e/assets-v1/9b540f8b-b22e-4a98-9109-6f9ea90c4bc2/image_120b228af66413293449fccde9287fb4.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/0c2b3fd2-83db-480b-a3c8-dc6828054d2d/banner_a21be9bc5012b9c27536b38995f6fc76.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/6d2d994d-c1f2-4b44-965b-d8fd1dbca1d3/mobile_43034fd46c39cf5cdb47858922f86311.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">50 Kent Ridge Crescent, National University of Singapore<br/> Singapore, 119279</strong></div> <div> <p style=\"text-align: justify;\"><span><span>T</span><span>he Ho Bee Auditorium<span> </span></span><span>is<span> </span></span><span>built in<span> </span></span><span>a modified horse-shoe design</span><span>,</span><span><span> </span>with stalls parterre and two<span> </span></span><span>c</span><span>ircle levels.</span><span> </span><span>It is acoustically treated and configured to<span> </span></span><span>achieve optimum acoustic performance.</span><span> </span><span>The<span> </span></span><span>Auditorium can be flexibly adapted to hold</span><span><span> </span>orchestra performances,<span> </span></span><span>music<span> </span></span><span>concerts, opera, dance</span><span>,</span><span><span> </span>and musicals.<span> </span></span><span>Additionally, the venue</span><span><span> </span>can also be used for multimedia presentations, seminars and convocation ceremonies.</span><span><span> </span>More recently, the Auditorium is equipped with digital live-streaming capability, and can host virtual or hybrid events.</span></span><span> </span></p> </div> </div>"
 },
 {
  "slug": "national-university-of-singapore-nus-university-cultural-centre-ucc-theatre",
  "title": "National University of Singapore (NUS) | University Cultural Centre (UCC) Theatre",
  "img": {
   "src": "/__l5e/assets-v1/77509b7e-d818-4edd-97ea-64645067613a/image_c8f9313ef173ef543991b4a55921b968.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/3a707b01-ad29-4a8f-a3bb-4b88edbadd6a/banner_987140cca29f28759dc140e198e5476d.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/31b873a1-689b-4b03-b23b-325e58e1b264/mobile_902e69be65e3f6ea48819dcfc4188326.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">50 Kent Ridge Crescent, National University of Singapore<br/> Singapore, 119279</strong></div> <div> <p>The Theatre is constructed to host a wide range of performances. Designed as a simple courtyard with 3 tiers of side galleries.</p> </div> </div>"
 },
 {
  "slug": "singapore-chinese-cultural-centre",
  "title": "Singapore Chinese Cultural Centre",
  "img": {
   "src": "/__l5e/assets-v1/8e29a274-3fa0-4d81-b8b0-7d1bc50b0673/image_33210a7786ba17777f59753160dd3081.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/21d0a285-bf6a-41f8-8deb-4855bd802872/banner_d1099d38a9c7c833af0692659172aa9d.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "/__l5e/assets-v1/814f59c3-d3be-44e8-ac17-ca18901fcd6a/mobile_1409f9c3e90db14a9c74ab5946feedb0.webp",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">1 Straits Boulevard, Singapore Chinese Cultural Centre (Level 9 &amp; 10)<br/> Singapore, 018906</strong><br/> </div> <div> <p>The Singapore Chinese Cultural Centre collaborates with arts and cultural groups and community partners to promote and develop local Chinese culture. Through engaging and accessible content, we hope to nurture greater appreciation of our multi-cultural identity and a stronger sense of belonging.</p> <p>Opened by our Patron, Prime Minister Lee Hsien Loong on 19 May 2017, our centre in the heart of city welcomes everyone to enjoy exhibitions, fairs, performances, seminars, talks, workshops and other cultural activities throughout the year.</p> </div> </div>"
 },
 {
  "slug": "sam-at-tanjong-pagar-distripark",
  "title": "SAM at Tanjong Pagar Distripark",
  "img": {
   "src": "/__l5e/assets-v1/31c01d65-c25d-430e-8a64-9da25f09cd61/image_5dcc1ee0986d72df7d5362eb86d5851f.webp",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "/__l5e/assets-v1/44b35842-cb39-4728-975a-5469aa90c565/banner_2c906420d3831c44ecfab04c6c4b7d20.webp",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": null,
  "about": "<div> <p style=\"text-align: justify;\">Singapore Art Museum opened in 1996 as the first art museum in Singapore. Also known as SAM, we present contemporary art from a Southeast Asian perspective for artists, art lovers and the art curious.<br/><br/>Sited in a historic port district alongside other art galleries, conservators and art logistics providers, SAM at Tanjong Pagar Distripark is Singapore's destination for contemporary art. Visitors can look forward to large-scale, immersive, and experimental art experiences by SAM in this new location.<br/><br/>For more information, please visit <a>www.singaporeartmuseum.sg</a></p> </div>"
 }
];
