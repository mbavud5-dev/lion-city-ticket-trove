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
  "href": "/activity/detail/26sg_bts",
  "title": "BTS WORLD TOUR 'ARIRANG' IN SINGAPORE",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/576acb86-cefe-4b73-bd66-30e3ee4f09fe/26sg_bts_27ff418193cc0f3103e7a4834cc423d2.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ad8368e5-9904-44c2-984b-79d0d7faeecf/26sg_bts_89afc37be58aa7d3ccabefbfa1eabe86.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_enwangyien",
  "title": "EN【LISTEN】World Tour Concert in Singapore EN 王翊恩【LISTEN】世界巡回演唱会 之新加坡站",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/755aad70-febb-4963-a71c-900888bf6d23/27sg_enwangyien_1aa5fd9a2d3d96e997ed091215aff557.png",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/3587291d-778b-4195-aad6-88078cfea256/27sg_enwangyien_e8d2578f491baec9c0e68236bb341be1.png",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_love972",
  "title": "LOVE 972最爱音乐会",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/a5f5609e-570a-4877-be00-09a6876e9548/27sg_love972_6bdd1361474d585fdbf2c512f9dd6183.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/53cbfb69-7af6-4e7d-bcaf-aeb50b8bdbcd/27sg_love972_003a80af863d0491006d65817ff66082.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_jasonleong",
  "title": "In Laughing Memory",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/45e244a5-9a79-4e4c-b450-8e8e5da8b839/27sg_jasonleong_bea850690e27fcc5962535de874f0472.png",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d0e16a05-227b-45c0-9ada-4db3d96e7fca/27sg_jasonleong_7e72e0f8241b897bd86aea6ad5e489a3.png",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_classics",
  "title": "葉麗儀 × 陳潔靈《Timeless Classics 盛世经典演唱会》新加坡站",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/01f7c7da-3bdd-443f-9ddf-daed2c646be7/27sg_classics_f4c61e78e9c0e786dc266291b2938250.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/7bb49aaf-d906-4b75-b756-13c69c768601/27sg_classics_35105a63c7a13b6deab81de4b082e1e8.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_masiwei",
  "title": "2027马思唯乐透人生巡回演唱会 – 新加坡 2027 MASIWEI THE LOTTERY TOUR - SINGAPORE",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/cf761c52-2b2c-4cd8-8c89-ab54c44fe794/27sg_masiwei_b0dbd6db425a012b27df65a8066da2f7.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/2fcdda6b-5c93-41b6-9909-0cf2a29dcc95/27sg_masiwei_1b8b19a980d1044053a557060e49b851.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_yellowcard",
  "title": "YELLOWCARD LIVE IN SINGAPORE",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/2a0ea983-b395-4650-9c23-5c4f49854946/27sg_yellowcard_5332b0b9ff387a5842c7960242afd0fe.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/88a1e212-4ff0-40e9-b058-fb4d94727bc0/27sg_yellowcard_838bf2a948c9e53661eb72999b1f9191.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_tiffany",
  "title": "Tiffany: 40th Anniversary Greatest Hits – Live in Singapore",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/05eada70-9773-468a-be0a-abcaec20f9f7/27sg_tiffany_fe68375e6eedac7a833c559e8f038417.png",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/f9efbc3f-824d-46c2-a828-d02bd75fc7d4/27sg_tiffany_f074969605fded35dec8677b986cc406.png",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_mothersday",
  "title": "世上只有妈妈好演唱会 - 新加坡站",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/7c31f06e-c420-4457-ab85-de020b23cc00/27sg_mothersday_c12c012f2525c1cac1cfa602650f3847.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/0d79bfa9-d45a-4a5c-b05a-9e6ac6812440/27sg_mothersday_b3889b6fc588b6386859052b1156651c.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_minami",
  "title": "Minami \"Timesick Traveler 2027\" Asia Tour in Singapore",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/a8b5386f-25e5-4fe5-9690-208ab8e2c301/27sg_minami_e33f2d00acf61674976caa84186b4a78.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/77d4c8e8-85d3-4fcc-8c92-f2bb186c57db/27sg_minami_2cc6db2732e18ce37faf4085dd78225d.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_torikelly",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/7177d3ab-b16d-4e93-b96e-988574fcffa6/27sg_torikelly_756c0f6fb528dc16ed524518ae405820.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ab50e5aa-4509-4eff-865a-ff292d1d40b8/27sg_torikelly_3a62098c70b9c4b66e8a09dda1dadc0c.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_songs4",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/180d4905-43b3-44d4-8461-cd08be2a665d/27sg_songs4_c6fda7eec46c1b7a9928fb74a577f971.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/9c50418c-33df-4f92-b726-2da61bd54f16/27sg_songs4_d8e0e8abcaa8142c7dcc7fa203c156f1.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_katseye",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/f8bb588f-b1f6-4852-b113-b213eb00499d/27sg_katseye_26d7b379d711ea183118a748585c74a9.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/e120ea7f-226a-4375-a19d-b4172959e997/27sg_katseye_9ac4f0414969b6249c0f10599d6fea9a.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_qwer",
  "title": "QWER 2nd TOUR < ROCKATION : ROCKET LAUNCH!! > IN SINGAPORE",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/9e50affa-102d-4921-ace7-e158ed4d82b2/27sg_qwer_d9832f87af284f8a2af7e5f57f070abe.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/28dad34a-113a-4c40-88db-ed71ecafec7d/27sg_qwer_ecf46cbddd93529607ef663dfcb04487.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_garethgates",
  "title": "[CANCELLED] Gareth Gates 25th Anniversary Live in Singapore",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/46617c86-933f-4099-ab92-2fae15ccf901/27sg_garethgates_76ee420c4ff80ffa3e705b84d3d45996.png",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/79507cba-7703-4fe2-9cd7-e82de38a2af2/27sg_garethgates_db055fb153805ab769267e954f95b7d3.png",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_doi",
  "title": "Disney On Ice presents Let's Dance!",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/28b85d7a-38d7-4e4d-b8ce-e03d9911f3d0/27sg_doi_5bb7213155e5b4b675418945e92bcad0.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b350500c-f78f-4a59-b632-4f3ce2f82aaf/27sg_doi_491e913c7f6d1dcb47915f1fae73ccc1.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_m2m",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/5e6b8982-01b5-4cca-bd5c-051b6fb27f21/27sg_m2m_62a9f0f345462b9f40c7cfc05cdd7675.png",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/0255e8b0-8114-41a8-9a2c-00ae5e219db2/27sg_m2m_0644aba8b9b7e7a03887dcae900bc830.png",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_brunomars",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/013c4ffc-2bac-4c82-9863-fbf03741887a/27sg_brunomars_4fc1168f3d661ebf32a5f8c17d69812e.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/feebd9a8-4de1-4b96-a740-877721e88b6e/27sg_brunomars_e5cba1fbfb8bd004c56e21006c3ba5a6.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_jaychou",
  "title": "Jay Chou “Carnival Ⅱ” World Tour 2027 in Singapore 「晴天 新加坡 嘉年华Ⅱ」2027 周杰伦世界巡回演唱会",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/9ca3d31f-3e4f-4bd4-a9ec-d823e49ee1af/27sg_jaychou_a15dfff75d2381cdeb404b79d35922a6.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/6071faf2-fb9b-45e0-89f4-189773acea2a/27sg_jaychou_4d8121f6a218e6a48c175bf71df6655f.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_bbdb",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/4dd0f591-0c4b-4472-89e4-ce2b2e0b1a91/27sg_bbdb_d557f4289394bb179305514c16e7905d.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/fc87b9e9-1974-4d9e-8ba8-a39e17bf272e/27sg_bbdb_c6ff046226fae54636acb744c7783010.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_enhypen",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/9c7d8baf-ab9a-41f3-b484-28cb2c5d9a22/27sg_enhypen_d5682bd93f3d965ddc4f13b58fe88d27.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/3dfddf84-25c6-46c2-8ef6-3af34d615a5c/27sg_enhypen_1514409d8801a50f7191c2271fa9fb69.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_caoyang",
  "title": "曹杨 Young「仅你可见 For Your Eyes Only」LIVE IN SINGAPORE Young “For Your Eyes Only” LIVE IN SINGAPORE",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/aeee5d6d-e8c7-4c8c-b158-dec5ce71783d/27sg_caoyang_d77416ff544deecd8dcdede73c376903.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b4184d6a-8ace-4d34-a331-cbcf0f9e921a/27sg_caoyang_2f2aa42d8621b4d64ec835fade4f3a41.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_tayaworship",
  "title": "TAYA: A Night Of Worship",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/a5b7f583-c04d-45f8-b925-3faa8bac7944/27sg_tayaworship_888b6c92c159734b71ef3ea7423a5904.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/8486a23c-a705-43b0-bac2-588dc0b7c7c5/27sg_tayaworship_68b401262da2e9a397a8353c75850f06.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_milet",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/002dc240-8fe6-4ecd-8b10-fec70afdcea2/27sg_milet_73e3d5d91b189a59c08b3ce415eb1b57.jpeg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/e929f48c-3966-45df-8eb7-527b36dde278/27sg_milet_8686d8f9f75910f344c052ac7fed01b8.jpeg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_westlife",
  "title": "Westlife 25: The Anniversary World Tour",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d692a0a9-b919-47f1-932e-f24393fc0e05/27sg_westlife_e049cd47902c7ce21a12e6e65923e5b6.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ea0dc158-0adb-47aa-817a-e2dab70cde30/27sg_westlife_34b9ee6216adb3c8ce95b29561ab95c4.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_maroon5",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b4e8f79d-de4b-4386-b3a8-2cbd04ee1985/27sg_maroon5_0eafa179c002652ae4db19da237f2b8c.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d1efc1e0-5103-474e-b567-011b6c3c316c/27sg_maroon5_86a0ae1be2ddc78c97605fe0fc8931af.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_freyaskye",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/556cc8e9-c344-4c52-be23-bce36ef1bf3d/27sg_freyaskye_e4145155c133939d749791e2c7a54ddc.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/88b9aca0-763d-4361-8502-e4c6afe0a5f5/27sg_freyaskye_c1e2eb7b0d4e32446c4f4006a8ffa2af.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_dohkyungsoo",
  "title": "2026 – 2027 DOH KYUNG SOO  CONCERT TOUR [DAY OFF] IN SINGAPORE",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/67e2620c-1d63-44d2-a01e-f54b8f4d7182/27sg_dohkyungsoo_f89f0b987de01d65461f30a09117b92a.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/4c39c8d0-6382-4ae0-b057-a6ce6f55924e/27sg_dohkyungsoo_56c0a44d5a0d279f12b2e484038735ad.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_kenshiyonezu",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/a8c5ce79-144d-4ee9-a831-0d65f8fbf5c5/27sg_kenshiyonezu_938f9ac6f8effbab2d99b685d7b061c9.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/a6046064-e2fc-489c-ab89-0d056539ae3f/27sg_kenshiyonezu_6be2c24f23e2c3a01ab67dd10fd9c917.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/26sg_feasthindia",
  "title": ".Feast & Hindia Live in Singapore",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/23a8ab7c-5136-4ef6-a456-3cdec41455e2/26sg_feasthindia_2cc16a36306a97028f586f098afc0f94.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/82d97721-6d7c-4a52-9004-fbf0311309b4/26sg_feasthindia_4523af26073c0fd2fc75c4efa0258b75.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_straykids",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/bb0d20e0-6ad6-4325-a20d-3ec72ef92fae/27sg_straykids_9d992f1dfe2f9b831cb04bce93e17e82.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/5c2e96ee-7064-450b-8e66-a2e1819e4a52/27sg_straykids_22fc892fd35eade9b4de122c3a2d5b22.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_damienrice",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/f22af771-94a6-430f-97b5-4cab1312b4b3/27sg_damienrice_1a4a3594328802d889ad71649a950962.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d61d2220-2877-44cd-a31b-5e2c294cf494/27sg_damienrice_fa0fac52f57894c2bc715d8f0da5f5c2.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_boynextdoor",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/4a5f6a9a-684b-4749-988d-df9c3fa2afb4/27sg_boynextdoor_10ddfde18fd789f52859148e5129f204.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/47d3f3f4-5b7e-4dec-b728-9a30c41b1ad0/27sg_boynextdoor_a19a11a7ae6df3ac6c1d90e0de443e4c.png",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_youngk",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/5e78a3ef-9757-4748-819d-cf3f98a39a68/27sg_youngk_4a44e16c7cff3eb221713d4f660bd881.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/52371807-c4a1-4f67-b48a-37380e84baec/27sg_youngk_54cf05d2e73ac050c08361b16c147c4a.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_yoasobi",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/1fb8dc43-d4ab-4472-8ba2-56ef1479b7dc/27sg_yoasobi_4f4111a505f8a2179f19e748fe316caf.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/6be004e9-b716-4a2b-9058-ceb02ab7d89d/27sg_yoasobi_251edffdf70886d340ed535d51b59650.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_siennaspiro",
  "title": "Sienna Spiro: My House Tour",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/99e7647f-f298-4a17-a314-77095bf859fd/27sg_siennaspiro_f9c0255ad2ef773bc81e321fa2c9c6ba.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/8064a508-9972-46da-b53b-ef1da93f5ba3/27sg_siennaspiro_cc4d10fbb89b122d924b15961cb23dfc.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_ericmoo",
  "title": "巫启贤《一起走过40的日子》演唱会 Eric Moo - Our Journey Through 40 Years Concert",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/93eb662a-2b43-4bda-bfcd-a421e54603f9/27sg_ericmoo_7554f4204c4add41cb59d2e9e7c241ba.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/828b7a57-4db5-4291-9e6e-87174034eb7e/27sg_ericmoo_dede578e858b048d3f059ca9d75cf990.jpg",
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
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d692a0a9-b919-47f1-932e-f24393fc0e05/27sg_westlife_e049cd47902c7ce21a12e6e65923e5b6.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ea0dc158-0adb-47aa-817a-e2dab70cde30/27sg_westlife_34b9ee6216adb3c8ce95b29561ab95c4.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_rebels",
  "title": "REBELS, The Musical",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b2bb797d-cf1c-406f-a80d-827352592bc8/27sg_rebels_f346a1cf72d5d83fabd32d445506774d.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/74ec16c4-744c-4a19-a5b8-5bf9f2e346a5/27sg_rebels_8deeb6144887c65997ce1f4c0659887b.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_enhypen",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/9c7d8baf-ab9a-41f3-b484-28cb2c5d9a22/27sg_enhypen_d5682bd93f3d965ddc4f13b58fe88d27.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/3dfddf84-25c6-46c2-8ef6-3af34d615a5c/27sg_enhypen_1514409d8801a50f7191c2271fa9fb69.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_freyaskye",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/556cc8e9-c344-4c52-be23-bce36ef1bf3d/27sg_freyaskye_e4145155c133939d749791e2c7a54ddc.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/88b9aca0-763d-4361-8502-e4c6afe0a5f5/27sg_freyaskye_c1e2eb7b0d4e32446c4f4006a8ffa2af.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_maroon5",
  "title": "",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b4e8f79d-de4b-4386-b3a8-2cbd04ee1985/27sg_maroon5_0eafa179c002652ae4db19da237f2b8c.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d1efc1e0-5103-474e-b567-011b6c3c316c/27sg_maroon5_86a0ae1be2ddc78c97605fe0fc8931af.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "href": "/activity/detail/27sg_mothersday",
  "title": "世上只有妈妈好演唱会 - 新加坡站",
  "desktop": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/7c31f06e-c420-4457-ab85-de020b23cc00/27sg_mothersday_c12c012f2525c1cac1cfa602650f3847.jpg",
   "w": 1150,
   "h": 500
  },
  "mobile": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/0d79bfa9-d45a-4a5c-b05a-9e6ac6812440/27sg_mothersday_b3889b6fc588b6386859052b1156651c.jpg",
   "w": 380,
   "h": 200
  }
 }
];
export const HOME_UPCOMING: Card[] = [
 {
  "href": "/activity/detail/26sg_bts",
  "title": "BTS WORLD TOUR 'ARIRANG' IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ad8368e5-9904-44c2-984b-79d0d7faeecf/26sg_bts_89afc37be58aa7d3ccabefbfa1eabe86.jpg",
   "w": 380,
   "h": 200
  },
  "date": "17 Dec 2026 (Thu.) ~ 22 Dec 2026 (Tue.)"
 },
 {
  "href": "/activity/detail/26sg_feasthindia",
  "title": ".Feast & Hindia Live in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/82d97721-6d7c-4a52-9004-fbf0311309b4/26sg_feasthindia_4523af26073c0fd2fc75c4efa0258b75.jpg",
   "w": 380,
   "h": 200
  },
  "date": "19 Dec 2026 (Sat.)"
 },
 {
  "href": "/activity/detail/26sg_kavana",
  "title": "[CANCELLED] KAVANA: Second Act Asia Tour 2026 in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/8e39f8a0-8c78-41eb-aa48-40d4d511e435/26sg_kavana_df2bcf56d390d5158620962ae8ca2509.jpg",
   "w": 380,
   "h": 200
  },
  "date": "20 Dec 2026 (Sun.)"
 },
 {
  "href": "/activity/detail/27sg_caoyang",
  "title": "曹杨 Young「仅你可见 For Your Eyes Only」LIVE IN SINGAPORE Young “For Your Eyes Only” LIVE IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b4184d6a-8ace-4d34-a331-cbcf0f9e921a/27sg_caoyang_2f2aa42d8621b4d64ec835fade4f3a41.jpg",
   "w": 380,
   "h": 200
  },
  "date": "02 Jan 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_ericmoo",
  "title": "巫启贤《一起走过40的日子》演唱会 Eric Moo - Our Journey Through 40 Years Concert",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/828b7a57-4db5-4291-9e6e-87174034eb7e/27sg_ericmoo_dede578e858b048d3f059ca9d75cf990.jpg",
   "w": 380,
   "h": 200
  },
  "date": "03 Jan 2027 (Sun.)"
 },
 {
  "href": "/activity/detail/27sg_qwer",
  "title": "QWER 2nd TOUR < ROCKATION : ROCKET LAUNCH!! > IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/28dad34a-113a-4c40-88db-ed71ecafec7d/27sg_qwer_ecf46cbddd93529607ef663dfcb04487.jpg",
   "w": 380,
   "h": 200
  },
  "date": "08 Jan 2027 (Fri.) ~ 09 Jan 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_jaychou",
  "title": "Jay Chou “Carnival Ⅱ” World Tour 2027 in Singapore 「晴天 新加坡 嘉年华Ⅱ」2027 周杰伦世界巡回演唱会",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/6071faf2-fb9b-45e0-89f4-189773acea2a/27sg_jaychou_4d8121f6a218e6a48c175bf71df6655f.jpg",
   "w": 380,
   "h": 200
  },
  "date": "08 Jan 2027 (Fri.) ~ 10 Jan 2027 (Sun.)"
 },
 {
  "href": "/activity/detail/27sg_dohkyungsoo",
  "title": "2026 – 2027 DOH KYUNG SOO  CONCERT TOUR [DAY OFF] IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/4c39c8d0-6382-4ae0-b057-a6ce6f55924e/27sg_dohkyungsoo_56c0a44d5a0d279f12b2e484038735ad.jpg",
   "w": 380,
   "h": 200
  },
  "date": "09 Jan 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_siennaspiro",
  "title": "Sienna Spiro: My House Tour",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/8064a508-9972-46da-b53b-ef1da93f5ba3/27sg_siennaspiro_cc4d10fbb89b122d924b15961cb23dfc.jpg",
   "w": 380,
   "h": 200
  },
  "date": "11 Jan 2027 (Mon.)"
 },
 {
  "href": "/activity/detail/27sg_westlife",
  "title": "Westlife 25: The Anniversary World Tour",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ea0dc158-0adb-47aa-817a-e2dab70cde30/27sg_westlife_34b9ee6216adb3c8ce95b29561ab95c4.jpg",
   "w": 380,
   "h": 200
  },
  "date": "16 Jan 2027 (Sat.) ~ 18 Jan 2027 (Mon.)"
 },
 {
  "href": "/activity/detail/27sg_garethgates",
  "title": "[CANCELLED] Gareth Gates 25th Anniversary Live in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/79507cba-7703-4fe2-9cd7-e82de38a2af2/27sg_garethgates_db055fb153805ab769267e954f95b7d3.png",
   "w": 380,
   "h": 200
  },
  "date": "22 Jan 2027 (Fri.)"
 },
 {
  "href": "/activity/detail/27sg_tayaworship",
  "title": "TAYA: A Night Of Worship",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/8486a23c-a705-43b0-bac2-588dc0b7c7c5/27sg_tayaworship_68b401262da2e9a397a8353c75850f06.jpg",
   "w": 380,
   "h": 200
  },
  "date": "22 Jan 2027 (Fri.)"
 }
];
export const HOME_LATEST: Card[] = [
 {
  "href": "/activity/detail/27sg_enwangyien",
  "title": "EN【LISTEN】World Tour Concert in Singapore EN 王翊恩【LISTEN】世界巡回演唱会 之新加坡站",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/3587291d-778b-4195-aad6-88078cfea256/27sg_enwangyien_e8d2578f491baec9c0e68236bb341be1.png",
   "w": 380,
   "h": 200
  },
  "date": "24 Jan 2027 (Sun.)"
 },
 {
  "href": "/activity/detail/27sg_rebels",
  "title": "REBELS, The Musical",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/74ec16c4-744c-4a19-a5b8-5bf9f2e346a5/27sg_rebels_8deeb6144887c65997ce1f4c0659887b.jpg",
   "w": 380,
   "h": 200
  },
  "date": "05 Feb 2027 (Fri.)"
 },
 {
  "href": "/activity/detail/27sg_masiwei",
  "title": "2027马思唯乐透人生巡回演唱会 – 新加坡 2027 MASIWEI THE LOTTERY TOUR - SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/2fcdda6b-5c93-41b6-9909-0cf2a29dcc95/27sg_masiwei_1b8b19a980d1044053a557060e49b851.jpg",
   "w": 380,
   "h": 200
  },
  "date": "13 Feb 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_love972",
  "title": "LOVE 972最爱音乐会",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/53cbfb69-7af6-4e7d-bcaf-aeb50b8bdbcd/27sg_love972_003a80af863d0491006d65817ff66082.jpg",
   "w": 380,
   "h": 200
  },
  "date": "27 Jan 2027 (Wed.)"
 },
 {
  "href": "/activity/detail/27sg_minami",
  "title": "Minami \"Timesick Traveler 2027\" Asia Tour in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/77d4c8e8-85d3-4fcc-8c92-f2bb186c57db/27sg_minami_2cc6db2732e18ce37faf4085dd78225d.jpg",
   "w": 380,
   "h": 200
  },
  "date": "05 Mar 2027 (Fri.)"
 },
 {
  "href": "/activity/detail/27sg_yellowcard",
  "title": "YELLOWCARD LIVE IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/88a1e212-4ff0-40e9-b058-fb4d94727bc0/27sg_yellowcard_838bf2a948c9e53661eb72999b1f9191.jpg",
   "w": 380,
   "h": 200
  },
  "date": "20 Apr 2027 (Tue.)"
 },
 {
  "href": "/activity/detail/27sg_classics",
  "title": "葉麗儀 × 陳潔靈《Timeless Classics 盛世经典演唱会》新加坡站",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/7bb49aaf-d906-4b75-b756-13c69c768601/27sg_classics_35105a63c7a13b6deab81de4b082e1e8.jpg",
   "w": 380,
   "h": 200
  },
  "date": "21 Feb 2027 (Sun.)"
 },
 {
  "href": "/activity/detail/27sg_jasonleong",
  "title": "In Laughing Memory",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d0e16a05-227b-45c0-9ada-4db3d96e7fca/27sg_jasonleong_7e72e0f8241b897bd86aea6ad5e489a3.png",
   "w": 380,
   "h": 200
  },
  "date": "03 Apr 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/27sg_tiffany",
  "title": "Tiffany: 40th Anniversary Greatest Hits – Live in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/f9efbc3f-824d-46c2-a828-d02bd75fc7d4/27sg_tiffany_f074969605fded35dec8677b986cc406.png",
   "w": 380,
   "h": 200
  },
  "date": "19 Feb 2027 (Fri.)"
 },
 {
  "href": "/activity/detail/27sg_mothersday",
  "title": "世上只有妈妈好演唱会 - 新加坡站",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/0d79bfa9-d45a-4a5c-b05a-9e6ac6812440/27sg_mothersday_b3889b6fc588b6386859052b1156651c.jpg",
   "w": 380,
   "h": 200
  },
  "date": "08 May 2027 (Sat.)"
 },
 {
  "href": "/activity/detail/26sg_bts",
  "title": "BTS WORLD TOUR 'ARIRANG' IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ad8368e5-9904-44c2-984b-79d0d7faeecf/26sg_bts_89afc37be58aa7d3ccabefbfa1eabe86.jpg",
   "w": 380,
   "h": 200
  },
  "date": "17 Dec 2026 (Thu.) ~ 22 Dec 2026 (Tue.)"
 },
 {
  "href": "/activity/detail/27sg_doi",
  "title": "Disney On Ice presents Let's Dance!",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b350500c-f78f-4a59-b632-4f3ce2f82aaf/27sg_doi_491e913c7f6d1dcb47915f1fae73ccc1.jpg",
   "w": 380,
   "h": 200
  },
  "date": "13 Mar 2027 (Sat.) ~ 21 Mar 2027 (Sun.)"
 }
];
export const HOME_VENUES: Card[] = [
 {
  "href": "/venues/apex-expo",
  "title": "Apex @ EXPO",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ef6b05e4-ae71-4155-81d4-31b7be046dfd/image_922f962bb22debf0ed245d4119ac4a94.jpg",
   "w": 180,
   "h": 180
  }
 },
 {
  "href": "/venues/national-stadium",
  "title": "National Stadium",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/bd8596f2-8606-4e40-8902-b81e25107df3/image_50819ae078f604ae8861ef012bd371fc.jpg",
   "w": 180,
   "h": 180
  }
 },
 {
  "href": "/venues/singapore-indoor-stadium",
  "title": "Singapore Indoor Stadium",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/5ddc7db1-d706-4810-980d-777c90257f82/image_9fdc9fcb3412c77fea4c2c36b10e07b9.jpg",
   "w": 180,
   "h": 180
  }
 },
 {
  "href": "/venues/the-star-performing-arts-centre-star-theatre",
  "title": "The Star Performing Arts Centre | Star Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/223f914a-f48a-48a4-af0e-ca9e6aba82d8/image_155829ba6ef9fa9cb0472ab4f12c4ef9.jpg",
   "w": 180,
   "h": 180
  }
 },
 {
  "href": "/venues/capitol-theatre",
  "title": "Capitol Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/67fdfc28-7910-4e5a-900e-9d9f88cacdd7/image_08f7f82dd2cea01d8a705d7001a858f1.jpg",
   "w": 180,
   "h": 180
  }
 },
 {
  "href": "/venues/esplanade-theatre",
  "title": "Esplanade Theatre ",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d51d244f-29e4-4e69-b1bc-674b276ac390/image_5edb916f6355fdaf98f6031182fd532c.jpg",
   "w": 180,
   "h": 180
  }
 }
];
export const EVENTS: SiteEvent[] = [
 {
  "slug": "26sg_bts",
  "title": "BTS WORLD TOUR 'ARIRANG' IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ad8368e5-9904-44c2-984b-79d0d7faeecf/26sg_bts_89afc37be58aa7d3ccabefbfa1eabe86.jpg",
   "w": 380,
   "h": 200
  },
  "label": "17 Dec 2026 (Thu.) ~ 22 Dec 2026 (Tue.)",
  "start": "2026-12-17",
  "end": "2026-12-22",
  "venues": [
   "National Stadium"
  ],
  "venueSlugs": [
   "national-stadium"
  ],
  "sessions": [
   {
    "when": "17 Dec 2026 (Thu.) 07:00 pm",
    "name": "BTS WORLD TOUR 'ARIRANG' IN SINGAPORE",
    "status": "This event is not on sale anymore."
   },
   {
    "when": "19 Dec 2026 (Sat.) 07:00 pm",
    "name": "BTS WORLD TOUR 'ARIRANG' IN SINGAPORE",
    "status": null
   },
   {
    "when": "20 Dec 2026 (Sun.) 07:00 pm",
    "name": "BTS WORLD TOUR 'ARIRANG' IN SINGAPORE",
    "status": null
   },
   {
    "when": "22 Dec 2026 (Tue.) 07:00 pm",
    "name": "BTS WORLD TOUR 'ARIRANG' IN SINGAPORE",
    "status": null
   }
  ],
  "categories": [
   "concerts"
  ],
  "latest": true,
  "order": 0,
  "lorder": 10
 },
 {
  "slug": "26sg_feasthindia",
  "title": ".Feast & Hindia Live in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/82d97721-6d7c-4a52-9004-fbf0311309b4/26sg_feasthindia_4523af26073c0fd2fc75c4efa0258b75.jpg",
   "w": 380,
   "h": 200
  },
  "label": "19 Dec 2026 (Sat.)",
  "start": "2026-12-19",
  "end": "2026-12-19",
  "venues": [
   "The Theatre at Mediacorp"
  ],
  "venueSlugs": [],
  "sessions": [
   {
    "when": "19 Dec 2026 (Sat.) 05:30 pm",
    "name": ".Feast & Hindia Live in Singapore (.FEAST Live in Singapore)",
    "status": null
   },
   {
    "when": "19 Dec 2026 (Sat.) 05:30 pm",
    "name": ".Feast & Hindia Live in Singapore (.FEAST and HINDIA (Bundle))",
    "status": null
   },
   {
    "when": "19 Dec 2026 (Sat.) 07:30 pm",
    "name": ".Feast & Hindia Live in Singapore (HINDIA Live in Singapore)",
    "status": "Sold Out"
   }
  ],
  "categories": [
   "concerts"
  ],
  "latest": true,
  "order": 1,
  "lorder": 18
 },
 {
  "slug": "26sg_kavana",
  "title": "[CANCELLED] KAVANA: Second Act Asia Tour 2026 in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/8e39f8a0-8c78-41eb-aa48-40d4d511e435/26sg_kavana_df2bcf56d390d5158620962ae8ca2509.jpg",
   "w": 380,
   "h": 200
  },
  "label": "20 Dec 2026 (Sun.)",
  "start": "2026-12-20",
  "end": "2026-12-20",
  "venues": [
   "The Theatre at Mediacorp"
  ],
  "venueSlugs": [],
  "sessions": [
   {
    "when": "20 Dec 2026 (Sun.) 04:00 pm",
    "name": "[CANCELLED] KAVANA: Second Act Asia Tour 2026 in Singapore",
    "status": "Cancelled"
   }
  ],
  "categories": [
   "concerts"
  ],
  "latest": true,
  "order": 2,
  "lorder": 17
 },
 {
  "slug": "27sg_caoyang",
  "title": "曹杨 Young「仅你可见 For Your Eyes Only」LIVE IN SINGAPORE Young “For Your Eyes Only” LIVE IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b4184d6a-8ace-4d34-a331-cbcf0f9e921a/27sg_caoyang_2f2aa42d8621b4d64ec835fade4f3a41.jpg",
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
  "order": 3,
  "lorder": 9999
 },
 {
  "slug": "27sg_ericmoo",
  "title": "巫启贤《一起走过40的日子》演唱会 Eric Moo - Our Journey Through 40 Years Concert",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/828b7a57-4db5-4291-9e6e-87174034eb7e/27sg_ericmoo_dede578e858b048d3f059ca9d75cf990.jpg",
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
  "order": 4,
  "lorder": 9999
 },
 {
  "slug": "27sg_qwer",
  "title": "QWER 2nd TOUR < ROCKATION : ROCKET LAUNCH!! > IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/28dad34a-113a-4c40-88db-ed71ecafec7d/27sg_qwer_ecf46cbddd93529607ef663dfcb04487.jpg",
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
  "order": 5,
  "lorder": 15
 },
 {
  "slug": "27sg_jaychou",
  "title": "Jay Chou “Carnival Ⅱ” World Tour 2027 in Singapore 「晴天 新加坡 嘉年华Ⅱ」2027 周杰伦世界巡回演唱会",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/6071faf2-fb9b-45e0-89f4-189773acea2a/27sg_jaychou_4d8121f6a218e6a48c175bf71df6655f.jpg",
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
  "order": 6,
  "lorder": 9999
 },
 {
  "slug": "27sg_dohkyungsoo",
  "title": "2026 – 2027 DOH KYUNG SOO  CONCERT TOUR [DAY OFF] IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/4c39c8d0-6382-4ae0-b057-a6ce6f55924e/27sg_dohkyungsoo_56c0a44d5a0d279f12b2e484038735ad.jpg",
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
  "order": 7,
  "lorder": 9999
 },
 {
  "slug": "27sg_siennaspiro",
  "title": "Sienna Spiro: My House Tour",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/8064a508-9972-46da-b53b-ef1da93f5ba3/27sg_siennaspiro_cc4d10fbb89b122d924b15961cb23dfc.jpg",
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
  "order": 8,
  "lorder": 9999
 },
 {
  "slug": "27sg_westlife",
  "title": "Westlife 25: The Anniversary World Tour",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ea0dc158-0adb-47aa-817a-e2dab70cde30/27sg_westlife_34b9ee6216adb3c8ce95b29561ab95c4.jpg",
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
  "order": 9,
  "lorder": 9999
 },
 {
  "slug": "27sg_garethgates",
  "title": "[CANCELLED] Gareth Gates 25th Anniversary Live in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/79507cba-7703-4fe2-9cd7-e82de38a2af2/27sg_garethgates_db055fb153805ab769267e954f95b7d3.png",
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
  "order": 10,
  "lorder": 16
 },
 {
  "slug": "27sg_tayaworship",
  "title": "TAYA: A Night Of Worship",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/8486a23c-a705-43b0-bac2-588dc0b7c7c5/27sg_tayaworship_68b401262da2e9a397a8353c75850f06.jpg",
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
  "order": 11,
  "lorder": 22
 },
 {
  "slug": "27sg_songs4",
  "title": "Songs That Keep Us Together 4 Concert",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/9c50418c-33df-4f92-b726-2da61bd54f16/27sg_songs4_d8e0e8abcaa8142c7dcc7fa203c156f1.jpg",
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
  "order": 12,
  "lorder": 13
 },
 {
  "slug": "27sg_boynextdoor",
  "title": "BOYNEXTDOOR TOUR ‘KNOCK ON VOL. 2’ IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/47d3f3f4-5b7e-4dec-b728-9a30c41b1ad0/27sg_boynextdoor_a19a11a7ae6df3ac6c1d90e0de443e4c.png",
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
  "order": 13,
  "lorder": 9999
 },
 {
  "slug": "27sg_youngk",
  "title": "Young K Solo Tour < YOUNGEST > In SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/52371807-c4a1-4f67-b48a-37380e84baec/27sg_youngk_54cf05d2e73ac050c08361b16c147c4a.jpg",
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
  "order": 14,
  "lorder": 9999
 },
 {
  "slug": "27sg_enwangyien",
  "title": "EN【LISTEN】World Tour Concert in Singapore EN 王翊恩【LISTEN】世界巡回演唱会 之新加坡站",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/3587291d-778b-4195-aad6-88078cfea256/27sg_enwangyien_e8d2578f491baec9c0e68236bb341be1.png",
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
  "order": 15,
  "lorder": 0
 },
 {
  "slug": "27sg_love972",
  "title": "LOVE 972最爱音乐会",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/53cbfb69-7af6-4e7d-bcaf-aeb50b8bdbcd/27sg_love972_003a80af863d0491006d65817ff66082.jpg",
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
  "order": 16,
  "lorder": 3
 },
 {
  "slug": "27sg_kenshiyonezu",
  "title": "KENSHI YONEZU 2026-2027 WORLD TOUR / GHOST",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/a6046064-e2fc-489c-ab89-0d056539ae3f/27sg_kenshiyonezu_6be2c24f23e2c3a01ab67dd10fd9c917.jpg",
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
  "order": 17,
  "lorder": 20
 },
 {
  "slug": "27sg_rebels",
  "title": "REBELS, The Musical",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/74ec16c4-744c-4a19-a5b8-5bf9f2e346a5/27sg_rebels_8deeb6144887c65997ce1f4c0659887b.jpg",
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
  "order": 19,
  "lorder": 1
 },
 {
  "slug": "27sg_katseye",
  "title": "KATSEYE: THE WILDWORLD TOUR",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/e120ea7f-226a-4375-a19d-b4172959e997/27sg_katseye_9ac4f0414969b6249c0f10599d6fea9a.jpg",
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
  "order": 32,
  "lorder": 14
 },
 {
  "slug": "27sg_maroon5",
  "title": "Maroon 5 Asia 2027 in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d1efc1e0-5103-474e-b567-011b6c3c316c/27sg_maroon5_86a0ae1be2ddc78c97605fe0fc8931af.jpg",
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
  "order": 9999,
  "lorder": 9999
 },
 {
  "slug": "27sg_masiwei",
  "title": "2027马思唯乐透人生巡回演唱会 – 新加坡 2027 MASIWEI THE LOTTERY TOUR - SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/2fcdda6b-5c93-41b6-9909-0cf2a29dcc95/27sg_masiwei_1b8b19a980d1044053a557060e49b851.jpg",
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
  "order": 20,
  "lorder": 2
 },
 {
  "slug": "27sg_freyaskye",
  "title": "Freya Skye - Stars Align Tour in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/88b9aca0-763d-4361-8502-e4c6afe0a5f5/27sg_freyaskye_c1e2eb7b0d4e32446c4f4006a8ffa2af.jpg",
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
  "latest": false,
  "order": 9999,
  "lorder": 9999
 },
 {
  "slug": "27sg_damienrice",
  "title": "Damien Rice “O” 25th Anniversary Tour",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d61d2220-2877-44cd-a31b-5e2c294cf494/27sg_damienrice_fa0fac52f57894c2bc715d8f0da5f5c2.jpg",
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
  "order": 39,
  "lorder": 21
 },
 {
  "slug": "27sg_tiffany",
  "title": "Tiffany: 40th Anniversary Greatest Hits – Live in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/f9efbc3f-824d-46c2-a828-d02bd75fc7d4/27sg_tiffany_f074969605fded35dec8677b986cc406.png",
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
  "order": 26,
  "lorder": 8
 },
 {
  "slug": "27sg_yoasobi",
  "title": "YOASOBI 11-CITY ASIA-OCEANIA TOUR 2026-2027 超惑星 “SUPER PLANET” in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/6be004e9-b716-4a2b-9058-ceb02ab7d89d/27sg_yoasobi_251edffdf70886d340ed535d51b59650.jpg",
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
  "order": 9999,
  "lorder": 9999
 },
 {
  "slug": "27sg_classics",
  "title": "葉麗儀 × 陳潔靈《Timeless Classics 盛世经典演唱会》新加坡站",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/7bb49aaf-d906-4b75-b756-13c69c768601/27sg_classics_35105a63c7a13b6deab81de4b082e1e8.jpg",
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
  "order": 24,
  "lorder": 6
 },
 {
  "slug": "27sg_milet",
  "title": "milet ASIA TOUR 2027 in SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/e929f48c-3966-45df-8eb7-527b36dde278/27sg_milet_8686d8f9f75910f344c052ac7fed01b8.jpeg",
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
  "order": 9999,
  "lorder": 9999
 },
 {
  "slug": "27sg_minami",
  "title": "Minami \"Timesick Traveler 2027\" Asia Tour in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/77d4c8e8-85d3-4fcc-8c92-f2bb186c57db/27sg_minami_2cc6db2732e18ce37faf4085dd78225d.jpg",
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
  "order": 22,
  "lorder": 4
 },
 {
  "slug": "27sg_straykids",
  "title": "Stray Kids World Tour < RUN IT SINGAPORE >",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/5c2e96ee-7064-450b-8e66-a2e1819e4a52/27sg_straykids_22fc892fd35eade9b4de122c3a2d5b22.jpg",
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
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b350500c-f78f-4a59-b632-4f3ce2f82aaf/27sg_doi_491e913c7f6d1dcb47915f1fae73ccc1.jpg",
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
  "order": 29,
  "lorder": 11
 },
 {
  "slug": "27sg_enhypen",
  "title": "2027 ENHYPEN WORLD TOUR 'BLOOD SAGA' IN SINGAPORE",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/3dfddf84-25c6-46c2-8ef6-3af34d615a5c/27sg_enhypen_1514409d8801a50f7191c2271fa9fb69.jpg",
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
  "slug": "27sg_m2m",
  "title": "M2M: The TWO Tour 2027 – Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/0255e8b0-8114-41a8-9a2c-00ae5e219db2/27sg_m2m_0644aba8b9b7e7a03887dcae900bc830.png",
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
  "order": 37,
  "lorder": 19
 },
 {
  "slug": "27sg_jasonleong",
  "title": "In Laughing Memory",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d0e16a05-227b-45c0-9ada-4db3d96e7fca/27sg_jasonleong_7e72e0f8241b897bd86aea6ad5e489a3.png",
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
  "order": 25,
  "lorder": 7
 },
 {
  "slug": "27sg_bbdb",
  "title": "beabadoobee: The Powerlines Tour in Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/fc87b9e9-1974-4d9e-8ba8-a39e17bf272e/27sg_bbdb_c6ff046226fae54636acb744c7783010.jpg",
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
  "order": 41,
  "lorder": 23
 },
 {
  "slug": "27sg_brunomars",
  "title": "Bruno Mars - The Romantic Tour",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/feebd9a8-4de1-4b96-a740-877721e88b6e/27sg_brunomars_e5cba1fbfb8bd004c56e21006c3ba5a6.jpg",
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
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/88a1e212-4ff0-40e9-b058-fb4d94727bc0/27sg_yellowcard_838bf2a948c9e53661eb72999b1f9191.jpg",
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
  "order": 23,
  "lorder": 5
 },
 {
  "slug": "27sg_mothersday",
  "title": "世上只有妈妈好演唱会 - 新加坡站",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/0d79bfa9-d45a-4a5c-b05a-9e6ac6812440/27sg_mothersday_b3889b6fc588b6386859052b1156651c.jpg",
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
  "order": 27,
  "lorder": 9
 },
 {
  "slug": "27sg_torikelly",
  "title": "Tori Kelly - God Must Really Love Me World Tour",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ab50e5aa-4509-4eff-865a-ff292d1d40b8/27sg_torikelly_3a62098c70b9c4b66e8a09dda1dadc0c.jpg",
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
  "order": 30,
  "lorder": 12
 }
];
export const CATEGORIES: Category[] = [
 {
  "slug": "concerts",
  "title": "Concerts",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/12922f3e-cd94-48e9-b939-406aee4a3882/image_58fb6bf8180383e1826b71593572f47c.jpg",
   "w": 380,
   "h": 250
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/5832a213-febf-4c70-88f5-d5ac7c88fe09/banner_3ae81c6d989f0ce4f182648be75139f4.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/a91998a5-882a-4b67-8076-0521b3b31618/mobile_cc7e417a33987f90139c5033c116906d.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "slug": "sports",
  "title": "Sports",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/96b5ca83-1391-4939-b1a6-1aed78f72da7/image_dca0a421ee65ac8d01b2561f14d17bdb.jpg",
   "w": 380,
   "h": 250
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/187e4dcf-1c60-486a-960b-953e645ff361/banner_802b312dbe9dfafee83bb8aaefe8bbe4.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/c31f011a-1e19-4825-b601-bd6ae801f5c4/mobile_454b1d976c3c41ac0b87111b458203c1.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "slug": "arts-theatre-comedy",
  "title": "Arts, Theatre & Comedy",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b5f9673e-488d-4fe9-88a4-52df3fa7e6c2/image_e3815186b8c79ef7a13922dda9de4c60.jpg",
   "w": 380,
   "h": 250
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/10f9141d-9365-4263-8023-c8d5d8ff61f3/banner_b6f76bd8e6e4e12ec06aa50cb16e4dda.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/4a0f9314-e106-4add-8d9a-8616475c55e0/mobile_fc37b85f100d0c3760697a4b151d4cc9.jpg",
   "w": 380,
   "h": 200
  }
 },
 {
  "slug": "family-entertainment",
  "title": "Family Entertainment",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/799bd281-6b82-4741-add4-259039b73258/image_2c00c0c3a1c6f86c9c2d41266cfd3a64.jpg",
   "w": 380,
   "h": 250
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/6757f3dc-e893-4639-9729-8503033bec89/banner_f0b1dd3ac71b10425416cdd48dfe14f9.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/15bc612f-2329-4128-b6ba-d7d1f8add179/mobile_48b98c42f9933607db2499e8c740d066.jpg",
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
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ef6b05e4-ae71-4155-81d4-31b7be046dfd/image_922f962bb22debf0ed245d4119ac4a94.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/2f00a8a0-f57e-47eb-b4ca-9a2e4a40be73/banner_43aa237ea84eea182762b2c619a9cdf0.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/c418a142-2007-441a-9e11-26d6c27a266d/mobile_2a7e664120eccc567c728f72c18e5928.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong><strong><span style=\"color: #0000ff;\"><span>1 Expo Drive<br/>Singapore 486150</span></span><br/></strong></strong> <p><span>Introducing Apex @ EXPO, a next-generation, versatile venue designed for large-scale immersive experiences, with a scalable capacity of up to 9,000 attendees. Designed around a plug and play concept, and equipped with modular staging and seating alongside professional grade production capabilities – including state of the art audio visual, lighting and digital technologies – the space supports high impact experiences across a wide spectrum of events, from large scale conferences to live concerts and performances.</span></p> <strong><br/><br/></strong></div> </div>"
 },
 {
  "slug": "national-stadium",
  "title": "National Stadium",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/bd8596f2-8606-4e40-8902-b81e25107df3/image_50819ae078f604ae8861ef012bd371fc.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/fd317655-b03b-4a35-8a29-a6512bf9cc8b/banner_6f08cf9387f47abcc820658996aaf931.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/6522044a-1475-4d6b-a31c-b6ee5b3604ee/mobile_c4deca73c2159c5236403dc4088338ce.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span style=\"color: #0000ff;\"><strong>1 Stadium Drive <br/></strong></span><span><span style=\"color: #0000ff;\"><strong>Singapore , 397629</strong></span><br/></span><br/>Opened in June 2014, the National Stadium is the pride of the nation providing spectators a stunning view of the Singapore city skyline.</div> <div style=\"text-align: center;\">The 55,000 capacity National Stadium has a retractable seating capability making it the only stadium in the world able to host a multitude of events such as rugby, cricket, football, athletics, concerts, family entertainment shows, national and community events.</div> </div>"
 },
 {
  "slug": "singapore-indoor-stadium",
  "title": "Singapore Indoor Stadium",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/5ddc7db1-d706-4810-980d-777c90257f82/image_9fdc9fcb3412c77fea4c2c36b10e07b9.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/3c7d1b73-dd1f-4293-844f-0e0ecf21dc23/banner_af6c44d1aba9253c5113b85901dd4937.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b54da0bf-d880-4df5-83aa-e1688ceb244a/mobile_140c26489331b7dd2b87561a7d74d56c.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span><span style=\"color: #0000ff;\"><strong>2 Stadium Walk</strong></span><br/><span><span style=\"color: #0000ff;\"><strong>Singapore, 397691</strong></span><br/></span><br/>The iconic Indoor Stadium has hosted a wide variety of sports and entertainment events, including Western and Asian superstars, family entertainment, award shows, sports matches and other large-scale events. It offers world-class technical facilities and a flexible configuration that scales for audiences from 4,000 to 12,000 spectators. </span></div> </div>"
 },
 {
  "slug": "the-star-performing-arts-centre-star-theatre",
  "title": "The Star Performing Arts Centre | Star Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/223f914a-f48a-48a4-af0e-ca9e6aba82d8/image_155829ba6ef9fa9cb0472ab4f12c4ef9.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/3712e424-b776-4203-872b-02759a10c1ae/banner_e2255179d7223ab5f9db4049c49b8378.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/01b58f8c-e674-44bc-af76-852296e2b94f/mobile_593fd0ff3e553a5481fc35829715f771.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong><span style=\"color: #0000ff;\">1 Vista Exchange Green</span></strong><br/><strong><span style=\"color: #0000ff;\">Singapore, 138617</span></strong><br/><br/>The key venue of The Star Performing Arts Centre, The Star Theatre is fitted with high-end audio, video and production lighting systems for an exceptional audio-visual experience. It heightens your enjoyment of a wide range of amplified music and speech events, as well as large-scale musical theatre and dance performances.</div> <div style=\"text-align: center;\">Featuring a traditional horseshoe shape, this auditorium offers custom-designed seating, including stalls and two circle levels. The last row of seats at the upper circle level is just 56 metres from the stage, creating an intimate ambience for this grand 5,000-seat venue.</div> <div style=\"text-align: center;\">Theatre sightlines are maximised and acoustics are designed for complete audience enjoyment. Imagine the crisp clarity of speeches in an auditorium supported by the audio system of studio recordings with ‘live’ broadcast quality.</div> <div style=\"text-align: center;\">The excellent back-of-house facility will also pamper artistes and the technical crew. They will enjoy a comprehensive suite of services on and off stage at the Reception Room and other dressing room facilities.</div> </div>"
 },
 {
  "slug": "capitol-theatre",
  "title": "Capitol Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/67fdfc28-7910-4e5a-900e-9d9f88cacdd7/image_08f7f82dd2cea01d8a705d7001a858f1.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/2f6fb596-d523-4694-a8f0-a833f34254ee/banner_14f8de4cd9c1187e80d7fadcc268bf31.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/7932a00f-fe43-4434-8f78-4cc554b6fb9f/mobile_f527317dc915a558cd8bcaf6615f23f8.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">11 Stamford Road, Capitol Piazza<br/>Singapore, 178884</strong><br/><br/></div> <div style=\"text-align: center;\"> <p style=\"text-align: left;\">The multi-functional space boasts one of the largest single screens in the region and an advanced rotational floor system that can transform the interior from a 1,000-seat configuration to a flat floor, and multiple seating arrangements in between, in under eight minutes. </p> <p style=\"text-align: left;\"><strong>Interesting Facts about Capitol Theatre</strong><br/> • Capitol Theatre was built in 1929 by M.A. Namazie, an early Singapore pioneer of Persian origin.<br/> • The Grand Dame, as it is fondly known, was the Republic’s first cinema and considered one of the finest cinemas of its time. It opened on 22 May 1930 with the musical comedy <i>Rio Rita</i>.<br/> • Spanning some 2,100 sq m, the theatre was designed by British architects P.H. Kys and F. Dowdeswell, who drew inspiration from the seating, lighting and plan of the Roxy Theatre in New York.<br/> • Before the Japanese Occupation, it was requisitioned by the British as a food depot and to screen films to boost morale. During the Occupation, in 1942, the Japanese took it over and renamed it Kyoei Gekkyo. After a few months, Western films were banned and it screened only Japanese or propaganda films.<br/> • The building’s façade was severely damaged by an explosion in 1944.<br/> • The theatre was sold to Shaw Organisation after World War II, but was acquired by the Singapore government for conservation in 1987, although Shaw continued to lease the building.<br/> • Capitol Theatre screened its last movie, <i>Soldier</i>, on 29 December 1998, and closed the next day.<br/> • It reopened on 19 May 2015 after a 17-year hiatus – including a four-year refurbishment – with the world premiere of <i>Singapura: The Musical</i>.<br/> • It now boasts both cinematic and theatrical capabilities, and is fitted with one of the largest single screens in the region. Direct ground-floor access also means that it is able to host red-carpet events, and was where <i>Crazy Rich Asians</i> made its Singapore debut.<br/> • The venue has 1,000 seats, but a rotational floor system means the area can be transformed into a flat floor in under eight minutes, lending itself to a variety of events, including weddings, conferences and galas.<br/> • Care has been taken to retain aspects of the theatre’s neoclassical design, including the Pegasus panels flanking the stage, the zodiac decoration on the dome ceiling, and the Art Deco detailing of the Capitol Theatre sign.</p> </div> </div>"
 },
 {
  "slug": "esplanade-theatre",
  "title": "Esplanade Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d51d244f-29e4-4e69-b1bc-674b276ac390/image_5edb916f6355fdaf98f6031182fd532c.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/dc9b6e89-a0cf-48cb-947c-beea435f16a2/banner_df8e16339ba38ab8adda1fe58ae66117.jpg",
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
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/76b059e6-6a3d-45ae-b1ff-ad7c01556cc6/image_fa45e9f53333afc475063c6b6cbb81d5.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/efeecb89-4ea7-4f2a-95dc-ce034d7e2fd5/banner_d8d2ea516065f3801de619f540e650d3.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/0263b2c0-1ca2-4e7c-9f15-ae6d566a4394/mobile_b5b15b60ca13fcb611a54a38003af804.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <p>Gateway Theatre is a multi-theatre venue in Bukit Merah Central. It is a creative arts space that promotes made-in-Singapore works and talents of all cultures, while developing an appreciation of the arts in Singapore. </p> <div style=\"text-align: center;\"><span style=\"color: #0000ff;\"><strong>3615 Jalan Bukit Merah</strong></span><br/><span style=\"color: #0000ff;\"><strong>Singapore, 159461</strong></span><br/><br/>Gateway Theatre's two largest venues are the 922-seat main Theatre and the 207-seat Black Box. Within the building are two studio spaces for multi-purpose use, an outdoor Sky Garden and small balcony gardens for open-air performances.</div> <div style=\"text-align: center;\">Originally used for movie screenings in the 1980’s, the main Theatre is now the prime space and heart of Gateway Theatre for arts and other performances. The intimate two-tiered theatre is fully equipped with a 12m x 6.75m LED wall and an array of visual, audio and lighting systems that can meet the needs of various art genres. It’s also great for product launches, conferences, film screenings or lectures.</div> </div>"
 },
 {
  "slug": "esplanade-concert-hall",
  "title": "Esplanade Concert Hall",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/e4cd0bc1-2e78-41f3-9d4a-88779c4513a1/image_a46d3d870bc06fbbab14435bcef48cb3.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ccb730a8-3718-40bf-933b-afa5999b7db4/banner_eaebf96a3cdd2232da0d32dd102d31ae.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/39d19a70-af34-4324-9ec3-f2305ea64164/mobile_e070d18538a788130e277cf97ad09911.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span><strong><span style=\"color: #0000ff;\">1 Esplanade Drive</span></strong><br/><strong><span style=\"color: #0000ff;\">Singapore, 038981</span></strong><br/><br/>The Concert Hall is Esplanade's crown jewel, which seats 1,630 and another 197 in the gallery. Chosen by Hamburg-based building data company Emporis in 2014 as one of the 15 most beautiful concert halls in the world, the hall boasts superb acoustics. It is one of only five such halls in the world with similar state-of-the-art features, which include reverberation chambers and an acoustic canopy that adapts the hall for different musical performances, producing optimum sound at every concert.</span></div> </div>"
 },
 {
  "slug": "esplanade-recital-studio",
  "title": "Esplanade Recital Studio",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/88630dbc-7fb9-4092-9151-5ea1eb1be736/image_6f4a9d4a6577da106e499170f989705c.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/9d97cb07-6029-429e-9e12-f5acefafbbcd/banner_446fa302a6887cbeccda1fe3247c13a8.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/c6f8b9ef-57f8-4376-8211-c428a5f8bb12/mobile_dc4a61cbf6f322ee9f0bbad45cc426e8.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">1 Esplanade Drive<br/>Singapore, 038981</strong><br/><br/></div> <div style=\"text-align: left;\"> <p style=\"text-align: left;\">The fan-shaped 245-seat Recital Studio is ideal for performances, from chamber music and solo recitals to amplified concerts. In addition to its timber flooring, the studio's wall and ceiling furnishes are specially designed to ensure superb acoustics.</p> <p style=\"text-align: left;\">Suitable uses:<br/> • Chamber music<br/> • Solo recitals<br/> • Amplified performances<br/> • Film screenings<br/> • Seminars / conferences / product launches</p> </div> </div>"
 },
 {
  "slug": "school-of-the-arts-singapore-sota-studio-theatre",
  "title": "School of the Arts Singapore (SOTA) | Studio Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ac19db3f-7433-4a95-a4f6-1b1dfd184959/image_9245232b082f1e8204c9294e235bdd56.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b454e495-1537-4edb-bfbc-fd620dbac584/banner_f1e7ed88ca61ba6949199c1577e8b03a.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/4f02569a-4c4a-47c2-a83d-faf5cf7afff2/mobile_6a2f6a9f8fb066f8fafd7a24cf4a03a3.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">1 Zubir Said Drive<br/> Singapore, 227968</strong><br/> </div> <div> <h3><strong>Artistic</strong></h3> <p>The interiors - a textured material palette of matt black off-form concrete walls with highlights of blackened steel along the balustrades - exudes a sense of raw aesthetics that incites the imagination and evokes creative self-expression.</p> <h3><strong>Customised</strong></h3> <p>A combination of 200-person retractable seating unit and additional loose seating offer flexibility for multi-configurational theatre formats.</p> <h3><strong>Box-in-Box</strong></h3> <p>Built using a box-in-box construction, the enclosure of the Studio Theatre is carefully isolated to minimise transmission of structural borne vibration and air borne noise.</p> <h3><strong>Comprehensive</strong></h3> <p>The room is equipped with a complete audio-visual and production lighting infrastructure to facilitate performances in any configuration.A mezzanine gallery all round affords added flexibility for stage production set up while technical access at high level is via a tension wire grid, allowing for safe access to production lighting and scenery rigging without the use of ladders.</p> </div> </div>"
 },
 {
  "slug": "scape-the-ground-theatre",
  "title": "SCAPE | The Ground Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/6139be04-07b2-4171-8965-c9d58ce425ee/image_1d54f36256f42dcbd99cd2410a83055b.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/e5a3760e-c398-4204-80a6-076d49094ee2/banner_93bcf30a4fad06cecb31fbd37407f6f7.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/369b8b19-1a78-4752-8b51-f447c4861eda/mobile_d082da3b7dfebd1c53508ce66fac8866.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">2 Orchard Link<br/> Singapore, 237978</strong><br/> </div> <div> <p>One of the largest indoor venues in Orchard Road, *SCAPE The Ground Theatre is perfect for hosting all kinds of events. The grand dame of all our venues, this large-capacity multi-purpose hall has seen parties, music concerts, dance competitions, theatre productions, sporting arenas, seminars, corporate dinners and warehouse sales held within its space. Highly customisable and configurable, how you can make use of The Ground Theatre to suit your needs is only limited by your imagination!</p> </div> </div>"
 },
 {
  "slug": "f1-pit-building",
  "title": "F1 Pit Building",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/4154565d-3003-41ee-8488-c527a06435dc/image_2df0fe5f08982bd50cd7902d89e99257.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/bd168b4d-6f28-46aa-9b27-14abd9b37666/banner_e9cd3135d49590d40b1d264866aef806.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/1e03164e-4696-4220-97f4-68594a2d9842/mobile_d22d4743c6cebfd0601e59ccd4811926.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">1 Republic Boulevard<br/> Singapore, 038975</strong></div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\"></strong></div> <div style=\"text-align: center;\"> <p>The Singapore Pit Building was built as a result of the Singapore SingTel Grand Prix. Located at 1 Republic Boulevard, The Pit Building is owned by the Singapore Tourism Board (STB). As the Singapore Grand Prix is only held every September period, The Pit Building is usually vacant before and after the race. Hence, during the non-race period, the 13 areas in the Pit Building is available for rental. These areas includes 9 hospitality suites on the second and third level and 4 garages located at the first floor.</p> </div> </div>"
 },
 {
  "slug": "arena-expo",
  "title": "Arena @ EXPO",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/20fa4dee-7e5e-47ac-9a69-cecc83ed7203/image_b5399dfebf91e52ab37450498f82d256.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/2bccd6a9-9c5a-48bf-8e2b-6a7f58ac911d/banner_b02a1d87927215a2ebb923437ae2ca69.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/c8fc64b8-8ba5-448e-84df-e8f3094809f4/mobile_437e1b322018994f27fc3ac009a6f978.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span style=\"color: #0000ff;\"><strong><span>1 Expo Drive<br/>Singapore 486150</span></strong></span><br/> <p><span>Introducing Arena @ EXPO, a versatile concert hall designed to host concerts </span><span>for</span><span><span> </span>up to 6,700 guests, while also catering to a range of events, from business conferences to lifestyle and entertainment programmes. This plug-and-play concert arena features a high-end AV system, powerful acoustics, adaptable seating capacities, versatile stage configurations, and well-equipped backstage facilities to support seamless event execution.</span></p> </div> </div>"
 },
 {
  "slug": "nafa-studio-theatre",
  "title": "NAFA Studio Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/6988873c-18c5-4980-acd3-d4255a601a05/image_cf21dcffd5d9912eecec64d6fb36d546.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/f7a3d601-26bc-4123-a216-303260ebee40/banner_9e0da47cee0b2c08a66f64987a45e479.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/ca781b09-f5cb-4aca-9c2f-972571c55016/mobile_993046a0e03f12983ad59fa1f08795bb.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">151 Bencoolen Street<br/> Singapore, 189656</strong><br/> </div> <div> <p>Established in 1938, the Nanyang Academy of Fine Arts (NAFA) is Singapore’s pioneer arts institution. The academy is known for its rigorous and high-quality curriculum, innovative and practitioners-led teaching approach, diverse artistic creations and community outreach.<br/> <br/> NAFA has nurtured 13 recipients of the Cultural Medallion - Singapore’s highest accolade bestowed on art practitioners who have significantly impacted arts and culture. Another 14 alumni have been presented the Young Artist Award. Many of the academy’s alumni have gone on to make their mark in the professional arts scene in Singapore and abroad.<br/> <br/> The academy offers full-time diploma and degree programmes across three schools: the School of Art and Design comprising 3D Design, Design &amp; Media, Fashion Studies and Fine Art programmes, the School of Music and the School of Arts Management, Dance and Theatre. Diploma courses are aligned with the degree courses offered in partnership with reputable universities in the United Kingdom.<br/> <br/> NAFA’s courses are designed and delivered by experienced art educators and leading industry practitioners. The academic schools regularly review and refine their curriculum to reflect the changing needs of the industry.<br/> <br/> Since 1999, NAFA has received polytechnic-level funding from Singapore’s Ministry of Education. In 2011, NAFA became the first comprehensive arts education institution in Singapore to be awarded the four-year EduTrust certificate from the Council for Private Education (now known as Committee for Private Education). It received its third four-year certification in 2019.<br/> <br/> As an advocate of lifelong learning, NAFA dedicates its effort to developing a greater appreciation of the arts for all ages. The NAFA Arts Preschool (formerly NAFA Arts Kindergarten), is the first arts-themed preschool in Singapore. The School of Young Talents offers weekend courses in art, dance, drama and music to 4- to 18-year-olds. For adults, the Centre for Lifelong Education offers enrichment courses and part-time certificate programmes.<br/> <br/> With a rich heritage, established track record and an unwavering dedication to the highest standards of arts education, NAFA strives to live up to its mission of “inspiring learning and growth through the arts”.</p> </div> </div>"
 },
 {
  "slug": "national-museum-of-singapore",
  "title": "National Museum of Singapore",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/67b54d11-7764-49dd-ac15-7db70b697318/image_d6a3711de8d042465326f8b0b5569176.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/e9b38f91-c986-4c64-a8ec-66960c844a2a/banner_fbb27d3f88e58e2f8d19e6b6ca3f4b64.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/20e48dc6-69c3-4832-9a33-bc816347631a/mobile_8dfe41269a1449131636125cbfece494.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">93 Stamford Road<br/> Singapore, 178897</strong><br/> </div> <div> <p>Plan your next event or workshop at the National Museum! From our classy Glass Atrium to our state-of-the-art Gallery Theatre, there is a space for every occasion. <br/> ► <a>https://www.nhb.gov.sg/nationalmuseum/visitor-information/nmsquicklinkretailvenuerental/venue-rental</a></p> </div> </div>"
 },
 {
  "slug": "national-library-drama-centre-theatre",
  "title": "National Library | Drama Centre Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/0cb8cec2-17af-483e-8a7d-185b1bd804db/image_b260b9a8390e9eeb4c0ab9df1023713b.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/76c23d11-4893-4b19-aa7b-c5943635b2dc/banner_17a73a067642bb9b9b8c20eab9332b78.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/c1c05a7c-dbdf-4164-95f0-9bb902f82c59/mobile_29b4c1438f28c80ec9138a1bab2c7707.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span style=\"color: #3366ff;\"><strong>100 Victoria Street</strong></span><br/><span style=\"color: #3366ff;\"><strong>Singapore, 188064</strong></span><br/><br/></div> <div style=\"text-align: center;\">Located in the National Library Building, Drama Centre is part of the bustling synergy made up of the surrounding arts facilities, attractions, educational institutions and commercial entities. With a theatre and black box, VIP lounge and function rooms, the performing arts space caters well to mid-sized theatrical productions, as well as talks and exhibitions.</div> <div style=\"text-align: center;\">Built at Fort Canning Park on the site originally for the Singapore Council for Adult Education, Drama Centre was the key platform for local companies starting out in the early 1980s, staging Singapore plays like Lao Jiu, Army Daze and Mail Order Brides.</div> <div style=\"text-align: center;\">The location of Drama Centre in the National Library building creates an unprecedented synergy with the arts facilities, attractions, institutions and the commercial sector to enliven the surrounding area.</div> <div style=\"text-align: center;\">Drama Centre adds to Singapore’s performing arts spaces with its 615-seat proscenium theatre. It also offers an intimate 123-seater black box, VIP lounge and function rooms to meet the diverse demands of today’s arts events – from mid-sized theatrical presentations, to intimate performances, talks and exhibitions.</div> <div style=\"text-align: center;\">Drama Centre, a National Arts Council arts venue, is managed by The Arts House Group.</div> </div>"
 },
 {
  "slug": "school-of-the-arts-singapore-sota-concert-hall",
  "title": "School Of The Arts Singapore (SOTA) Concert Hall",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/72a56222-6bca-479b-9cdb-25221eecf2d9/image_a347f6870002dea09ae8d922476498ff.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/f76388bb-644e-4f85-98a5-c7f96b96af46/banner_fc1ccfcd017f47d942d2c31908d94a53.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/d9491af7-9b75-4cd2-8d06-843ad688a1dd/mobile_c5ef8c71c96805a1e1dbcc34838ad764.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong><span style=\"color: #0000ff;\">1 Zubir Said Drive</span><br/><span style=\"color: #0000ff;\">Singapore, 227968</span><br/><br/>PAR EXCELLENCE</strong></div> <div style=\"text-align: center;\">Designed with a box-in-box construction and crafted using minimal applied interior finishes, the Concert Hall offers exceptional acoustics for classical recitals and choral works.The enclosing upper walls of the Concert Hall are formed out of rhythmic rows of precisely shaped mustard coloured precast concrete pillows, complemented by the warm solid white oak of the splayed inner lower walls that are detailed with finesse to achieve fine acoustics.The auditorium is equipped with comprehensive audio-visual infrastructure and also hosts a dedicated recording room.<br/><br/></div> <div style=\"text-align: center;\"><strong>ADJUSTABLE</strong></div> <div style=\"text-align: center;\">Dependent on concert requirements, fabric banners may be deployed from the ceiling to alter the room reverberation time.A motorised choir stall moves up and down stage, allowing the size of the performance area to be altered.<br/><br/><br/></div> </div>"
 },
 {
  "slug": "school-of-the-arts-singapore-sota-drama-theatre",
  "title": "School Of The Arts Singapore (SOTA) Drama Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/a63bba62-5062-4be0-962e-aab1ba988aee/image_67d3c1ad82b134843da7894d2c9b831c.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/aad78b73-2042-4997-b2d0-7f3ac9762c5c/banner_6950a8081552b1733f93afb9be29ea90.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/e6e125d7-befd-41c1-9476-3abc390c55a9/mobile_06a03ccaecc45f9942326c3fe74a933c.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <span>Embraced by layered curved walls of steel mesh enclosed panels, the Venetian red interiors of the Drama Theatre is kept animated by the randomly pixelated shades of the fabric seats, emanating a lively atmosphere amid vibrant hues.</span> </div>"
 },
 {
  "slug": "ocbc-arena",
  "title": "OCBC Arena",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/c53c2a28-5603-43e5-91c5-0a6c6ce998c5/image_18deb53d43cc2ceee2a8bca2ec0ac941.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/5e832c83-def2-446c-b52b-eeae9d07953f/banner_8b2c82d9d73db196c4e9b99da3a126ba.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/497569c5-12ba-41ca-b0cb-94decba96675/mobile_2313df8fd54ac19cc5b52a8e8b43d573.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span style=\"color: #3366ff;\"><strong>7 Stadium Drive</strong></span><br/><span style=\"color: #3366ff;\"><strong>Singapore, 397631</strong></span><br/><br/>The OCBC Arena is the proud home of the six National Sports Associations. The facilities at the Singapore Sports Hub are built for multi-purpose usage that includes community/ public usage and elite athletes training. As the various National Sports Associations are progressively commencing their trainings at the respective venues, certain time slots will be closed to the public to accommodate their training sessions.</div> <div style=\"text-align: center;\">For more information, please visit <a>http://www.sportshub.com.sg/Venues/Pages/ocbc-arena.aspx</a></div> </div>"
 },
 {
  "slug": "esplanade-annexe-studio",
  "title": "Esplanade | Annexe Studio",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/40a59f11-a5d0-4842-9327-b006fb64dbd4/image_d10449be9f40d1836567a3fcc7d8b150.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/eda04ef0-251a-467c-971a-fdb96387dd19/banner_09b6eb94ebd30ef7f97470d770e03047.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/4ec207ed-a50c-4f6e-9b5b-73a1c04ef967/mobile_d47c7aa899aa6a8d4fc048bf1eca5565.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">1 Esplanade Drive<br/> Singapore, 038981</strong><br/> </div> <div> <p>Located next to Esplanade Mall, the Annexe Studio is a raw and flexible two-storey space, suitable for artist residencies and development programmes, rehearsals, workshops and masterclasses. Converted from a dance club, the studio is another versatile performance venue in Esplanade.</p> </div> </div>"
 },
 {
  "slug": "ocbc-aquatic-centre",
  "title": "OCBC Aquatic Centre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/29144383-a382-40a4-9b0c-eb0202418881/image_af1c69c8897f2d42918063b7d7a941bc.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/cde4c8d2-45ed-4be1-a4f9-a552d670882a/banner_288412ff1c8e0f466a50064cde7a927f.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b3250f98-643c-43cc-b0bc-ba80cfeb433e/mobile_a5a8a7d608e0aebd7f9860571901c848.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> The OCBC Aquatic Centre is ideal for both community use and elite athlete training. As a 3,000 seat world class facility, it is the perfect location to host a variety of community, regional and international competitions.<br/><br/>The OCBC Aquatic Centre is proud to be the home to Singapore Swimming Association and will serve as a host venue for the 28th South East Asian Games 2015.<br/><br/>​Lap swimming is an excellent workout for everyone from the aquatic enthusiast to the occasional swimmer! Regular exercise in an aquatic environment is an ideal way to enjoy the benefits of a training workout programme that will enable you to stay fit, healthy and well. The OCBC Aquatic Centre’s 10 lane competition pool and 8 lane training pool, with its cooler water, is perfect for any swimmer.<br/><br/>Our lap swimming hours will start from 7am to 10pm in the Training Pool. The competition pool will be available on selected days.<br/><br/>For more information, visit <a>http://www.sportshub.com.sg/Venues/Pages/ocbc-aquatic-centre.aspx/Venues/Pages/ocbc-aquatic-centre.aspx</a><a></a> </div>"
 },
 {
  "slug": "suntec-singapore-convention-exhibition-centre",
  "title": "Suntec Singapore Convention & Exhibition Centre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/e963d0a7-0b1d-4340-8321-a3d03e8523c4/image_4f3f6fddd5bf9fb4afc9383708532ace.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/0173648e-b681-4316-95d9-44ddf93f6463/banner_d22482eda5cd00e54049ff26c3657b6c.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/513f2f36-4f61-4870-8db6-963fab46f9d7/mobile_30eb89134da2e0b04a236ca0151b66fb.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span><strong><span style=\"color: #0000ff;\">1 Raffles Boulevard, Suntec City</span></strong><br/><strong><span style=\"color: #0000ff;\">Singapore, 039593</span></strong><br/><br/>Suntec Singapore is the World’s Leading Meetings &amp; Conference Centre, located at the heart of Asia's most integrated meetings, conventions and exhibitions hub. With great versatility featuring 42,000m² of flexible customisable space, free WiFi, digital signage, an excellent range of culinary choices and a dedicated team of service experts, our </span><a>award-winning</a><span> facility can cater to events from 10 to 10,000 persons.<br/><br/>Only 20 minutes from Changi International Airport, Suntec Singapore is conveniently located in the Central Business District and just minutes from the city's entertainment and cultural attractions. Suntec Singapore offers direct access to 5,200 hotel rooms, 1,000 retail outlets, 300 restaurants, 6 museums and Esplanade - Theatres on the Bay. <br/></span></div> </div>"
 },
 {
  "slug": "victoria-theatre",
  "title": "Victoria Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/9587c5b6-93f5-4799-ae40-3d365101744e/image_8be2f615cc2f80d73dbd69ff464a29f1.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/a612f500-8ee4-4689-a786-daf9c61e2905/banner_f6f994b4c0b613bdff5f8841eb714533.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/7750d648-c201-4447-8c6a-cff08c0bb358/mobile_3eaed4d6725c381d993e6bf2fc22fba7.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span><strong><span style=\"color: #0000ff;\">8 Empress Place</span></strong><br/><strong><span style=\"color: #0000ff;\">Singapore, 179556</span></strong><br/><br/>C</span>onstructed between 1855 and 1862 and originally built as a Town Hall, Victoria Theatre is the older of the two buildings that make up this performing arts venue. The Town Hall was converted into a theatre in 1908 and was renamed Victoria Theatre.</div> <div style=\"text-align: center;\">Victoria Theatre is set in a black box, offering a seating capacity of 614 and the flexibility for the formation of an extended forestage or an orchestra pit when required. When the orchestra pit is in use, the seating capacity is 536. The Theatre is wheelchair accessible in the Stalls area.</div> <div style=\"text-align: center;\">The intimate space features a curved seating plan that “hugs” the stage, bringing the audience closer to performers. Cast iron components were taken from the old Theatre’s chairs and re-purposed into horizontal bands set across the timber walls to improve the acoustics of the space.</div> <div style=\"text-align: center;\">Adjacent to the Theatre is a suite, which can be used as a private hospitality suite or as an extension of the Theatre Main Foyer. Suitable for a maximum of 10 – 15 people, the Theatre Suite is linked to the Theatre via Door 3.</div> </div>"
 },
 {
  "slug": "victoria-concert-hall",
  "title": "Victoria Concert Hall",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/c1fb95d2-1bce-4851-aef6-2812afbd5a5d/image_ec5778d2764bbf76a3d5c6276b3409b0.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/b50d00cf-4aea-4858-9694-b5ffdf60aed4/banner_95a860af9215907464a4282a1fbea65e.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/95ca6b81-1661-4f79-b8a4-9d5bb8db1082/mobile_44198754fe6497140394a5b1824b8d0c.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><span><strong><span style=\"color: #0000ff;\">9 Empress Place</span></strong><br/><strong><span style=\"color: #0000ff;\">Singapore, 179556</span></strong><br/><br/>F</span>irst established in 1862, the Victoria Theatre &amp; Victoria Concert Hall is one of the most recognisable landmarks in Singapore. The heritage building located in the heart of the city’s Civic District contains a 614-seat Theatre and a 673-seat Concert Hall.</div> <div style=\"text-align: center;\">In 2010, the national monument underwent a four-year refurbishment to restore its neo-classical façade while getting new state-of-the-art facilities and amenities. The redevelopment also saw the addition of two smaller rooms for music, dance and theatre rehearsals.</div> <div style=\"text-align: center;\">Having played a role in the country’s history for over 150 years, the Victoria Theatre &amp; Victoria Concert Hall continues to be an exciting mid-sized platform, supporting the growth of Singapore’s arts industry.</div> <div style=\"text-align: center;\">Victoria Theatre &amp; Victoria Concert Hall is managed by Arts House Group.</div> </div>"
 },
 {
  "slug": "national-university-of-singapore-nus-ho-bee-auditorium",
  "title": "National University of Singapore (NUS) | Ho Bee Auditorium",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/dd419fc7-0c2b-4ca6-8b1f-5dbd907f352d/image_120b228af66413293449fccde9287fb4.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/a50c6818-51f7-4776-8547-51bf9aa0b868/banner_a21be9bc5012b9c27536b38995f6fc76.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/a90f8ea1-41de-4a10-855f-bddbb315b361/mobile_43034fd46c39cf5cdb47858922f86311.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">50 Kent Ridge Crescent, National University of Singapore<br/> Singapore, 119279</strong></div> <div> <p style=\"text-align: justify;\"><span><span>T</span><span>he Ho Bee Auditorium<span> </span></span><span>is<span> </span></span><span>built in<span> </span></span><span>a modified horse-shoe design</span><span>,</span><span><span> </span>with stalls parterre and two<span> </span></span><span>c</span><span>ircle levels.</span><span> </span><span>It is acoustically treated and configured to<span> </span></span><span>achieve optimum acoustic performance.</span><span> </span><span>The<span> </span></span><span>Auditorium can be flexibly adapted to hold</span><span><span> </span>orchestra performances,<span> </span></span><span>music<span> </span></span><span>concerts, opera, dance</span><span>,</span><span><span> </span>and musicals.<span> </span></span><span>Additionally, the venue</span><span><span> </span>can also be used for multimedia presentations, seminars and convocation ceremonies.</span><span><span> </span>More recently, the Auditorium is equipped with digital live-streaming capability, and can host virtual or hybrid events.</span></span><span> </span></p> </div> </div>"
 },
 {
  "slug": "national-university-of-singapore-nus-university-cultural-centre-ucc-theatre",
  "title": "National University of Singapore (NUS) | University Cultural Centre (UCC) Theatre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/26d370ca-d813-4c41-bcfe-3f0607df8f46/image_c8f9313ef173ef543991b4a55921b968.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/f4c99d94-d131-464f-a22d-d540607e18dd/banner_987140cca29f28759dc140e198e5476d.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/11da5313-88c3-4870-96be-48af3010e7e9/mobile_902e69be65e3f6ea48819dcfc4188326.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">50 Kent Ridge Crescent, National University of Singapore<br/> Singapore, 119279</strong></div> <div> <p>The Theatre is constructed to host a wide range of performances. Designed as a simple courtyard with 3 tiers of side galleries.</p> </div> </div>"
 },
 {
  "slug": "singapore-chinese-cultural-centre",
  "title": "Singapore Chinese Cultural Centre",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/945802eb-dc9e-4c4f-bb5a-55d6c7fa70ae/image_33210a7786ba17777f59753160dd3081.jpg",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/2c21084e-e0bd-4bb8-b41a-9b265bcf2a0e/banner_d1099d38a9c7c833af0692659172aa9d.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/dfca307f-848b-422c-bec9-fd955c7d5608/mobile_1409f9c3e90db14a9c74ab5946feedb0.jpg",
   "w": 380,
   "h": 200
  },
  "about": "<div> <div style=\"text-align: center;\"><strong style=\"color: #026cdf;\">1 Straits Boulevard, Singapore Chinese Cultural Centre (Level 9 &amp; 10)<br/> Singapore, 018906</strong><br/> </div> <div> <p>The Singapore Chinese Cultural Centre collaborates with arts and cultural groups and community partners to promote and develop local Chinese culture. Through engaging and accessible content, we hope to nurture greater appreciation of our multi-cultural identity and a stronger sense of belonging.</p> <p>Opened by our Patron, Prime Minister Lee Hsien Loong on 19 May 2017, our centre in the heart of city welcomes everyone to enjoy exhibitions, fairs, performances, seminars, talks, workshops and other cultural activities throughout the year.</p> </div> </div>"
 },
 {
  "slug": "sam-at-tanjong-pagar-distripark",
  "title": "SAM at Tanjong Pagar Distripark",
  "img": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/04d79eac-301b-4df5-bf82-a8251354bd7a/image_5dcc1ee0986d72df7d5362eb86d5851f.png",
   "w": 180,
   "h": 180
  },
  "banner": {
   "src": "https://lion-city-ticket-trove.lovable.app/__l5e/assets-v1/714eafb1-360f-41e6-a780-d99e08583293/banner_2c906420d3831c44ecfab04c6c4b7d20.jpg",
   "w": 1150,
   "h": 500
  },
  "mobileBanner": null,
  "about": "<div> <p style=\"text-align: justify;\">Singapore Art Museum opened in 1996 as the first art museum in Singapore. Also known as SAM, we present contemporary art from a Southeast Asian perspective for artists, art lovers and the art curious.<br/><br/>Sited in a historic port district alongside other art galleries, conservators and art logistics providers, SAM at Tanjong Pagar Distripark is Singapore's destination for contemporary art. Visitors can look forward to large-scale, immersive, and experimental art experiences by SAM in this new location.<br/><br/>For more information, please visit <a>www.singaporeartmuseum.sg</a></p> </div>"
 }
];
