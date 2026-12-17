import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef, useState, type SyntheticEvent } from "react";

type Img = { src: string; w: number; h: number };
type Country = { href: string; lang: string; flag: string; name: string };
type Banner = { href: string; title: string; desktop: Img; mobile: Img };
type Card = { href: string; title: string; img: Img; date?: string };

const COUNTRIES: Country[] = [
  {
    href: "https://www.ticketmaster.com.au",
    lang: "en",
    flag: "/site-assets/images/flags/au.svg",
    name: "Australia",
  },
  {
    href: "https://www.ticketmaster.be",
    lang: "en",
    flag: "/site-assets/images/flags/be.svg",
    name: "Belgium",
  },
  {
    href: "https://www.ticketmaster.com.br",
    lang: "en",
    flag: "/site-assets/images/flags/br.svg",
    name: "Brasil",
  },
  {
    href: "https://www.ticketmaster.ca",
    lang: "en",
    flag: "/site-assets/images/flags/ca.svg",
    name: "Canada",
  },
  {
    href: "https://www.ticketmaster.cz",
    lang: "cs",
    flag: "/site-assets/images/flags/cz.svg",
    name: "Česká republika",
  },
  {
    href: "https://www.ticketmaster.cl",
    lang: "en",
    flag: "/site-assets/images/flags/cl.svg",
    name: "Chile",
  },
  {
    href: "https://www.ticketmaster.cy/",
    lang: "el",
    flag: "/site-assets/images/flags/cy.svg",
    name: "Cyprus",
  },
  {
    href: "https://www.ticketmaster.dk",
    lang: "da",
    flag: "/site-assets/images/flags/dk.svg",
    name: "Danmark",
  },
  {
    href: "https://www.ticketmaster.de",
    lang: "de",
    flag: "/site-assets/images/flags/de.svg",
    name: "Deutschland",
  },
  {
    href: "https://www.ticketmaster.es",
    lang: "es",
    flag: "/site-assets/images/flags/es.svg",
    name: "España",
  },
  {
    href: "https://www.ticketmaster.fr",
    lang: "en",
    flag: "/site-assets/images/flags/fr.svg",
    name: "France",
  },
  {
    href: "https://www.ticketmaster.ie",
    lang: "it",
    flag: "/site-assets/images/flags/ie.svg",
    name: "Ireland",
  },
  {
    href: "https://www.ticketmaster.co.il/homepage/ALL/iw",
    lang: "he",
    flag: "/site-assets/images/flags/il.svg",
    name: "Israel",
  },
  {
    href: "https://www.ticketmaster.it",
    lang: "it",
    flag: "/site-assets/images/flags/it.svg",
    name: "Italia",
  },
  {
    href: "https://www.ticketmaster.com.mx",
    lang: "es",
    flag: "/site-assets/images/flags/mx.svg",
    name: "México",
  },
  {
    href: "https://www.ticketmaster.nl",
    lang: "nl",
    flag: "/site-assets/images/flags/nl.svg",
    name: "Nederland",
  },
  {
    href: "https://www.ticketmaster.co.nz",
    lang: "en",
    flag: "/site-assets/images/flags/nz.svg",
    name: "New Zealand",
  },
  {
    href: "https://www.ticketmaster.no",
    lang: "no",
    flag: "/site-assets/images/flags/no.svg",
    name: "Norge",
  },
  {
    href: "https://www.ticketmaster.at",
    lang: "de",
    flag: "/site-assets/images/flags/at.svg",
    name: "Österreich",
  },
  {
    href: "https://www.ticketmaster.pe/",
    lang: "es",
    flag: "/site-assets/images/flags/pe.svg",
    name: "Peru",
  },
  {
    href: "https://ticketmaster.ph/",
    lang: "en",
    flag: "/site-assets/images/flags/ph.svg",
    name: "Philippines",
  },
  {
    href: "https://www.ticketmaster.pl",
    lang: "pl",
    flag: "/site-assets/images/flags/pl.svg",
    name: "Polska",
  },
  {
    href: "https://www.ticketmaster.co.za",
    lang: "en",
    flag: "/site-assets/images/flags/za.svg",
    name: "South Africa",
  },
  {
    href: "https://www.ticketmaster.fi",
    lang: "fi",
    flag: "/site-assets/images/flags/fi.svg",
    name: "Suomi",
  },
  {
    href: "https://www.ticketmaster.se",
    lang: "sv",
    flag: "/site-assets/images/flags/se.svg",
    name: "Sverige",
  },
  {
    href: "https://www.ticketmaster.ch",
    lang: "en",
    flag: "/site-assets/images/flags/ch.svg",
    name: "Switzerland",
  },
  {
    href: "https://tixcraft.com",
    lang: "en",
    flag: "/site-assets/images/flags/tw.svg",
    name: "Taiwan",
  },
  {
    href: "https://ticketmaster.co.th/",
    lang: "en",
    flag: "/site-assets/images/flags/th.svg",
    name: "Thailand",
  },
  {
    href: "https://www.biletix.com",
    lang: "tr",
    flag: "/site-assets/images/flags/tr.svg",
    name: "Türkiye",
  },
  {
    href: "https://www.ticketmaster.ae",
    lang: "en",
    flag: "/site-assets/images/flags/ae.svg",
    name: "United Arab Emirates",
  },
  {
    href: "https://www.ticketmaster.co.uk",
    lang: "en",
    flag: "/site-assets/images/flags/uk.svg",
    name: "United Kingdom",
  },
  {
    href: "https://www.ticketmaster.com",
    lang: "en",
    flag: "/site-assets/images/flags/us.svg",
    name: "United States",
  },
  {
    href: "https://www.ticketmaster.gr",
    lang: "el",
    flag: "/site-assets/images/flags/gr.svg",
    name: "Ελλάδα",
  },
];

const BANNERS: Banner[] = [
  {
    href: "/activity/detail/26sg_bts",
    title: "BTS WORLD TOUR 'ARIRANG' IN SINGAPORE",
    desktop: {
      src: "/__l5e/assets-v1/576acb86-cefe-4b73-bd66-30e3ee4f09fe/26sg_bts_27ff418193cc0f3103e7a4834cc423d2.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/ad8368e5-9904-44c2-984b-79d0d7faeecf/26sg_bts_89afc37be58aa7d3ccabefbfa1eabe86.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_enwangyien",
    title:
      "EN【LISTEN】World Tour Concert in Singapore EN 王翊恩【LISTEN】世界巡回演唱会 之新加坡站",
    desktop: {
      src: "/__l5e/assets-v1/755aad70-febb-4963-a71c-900888bf6d23/27sg_enwangyien_1aa5fd9a2d3d96e997ed091215aff557.png",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/3587291d-778b-4195-aad6-88078cfea256/27sg_enwangyien_e8d2578f491baec9c0e68236bb341be1.png",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_love972",
    title: "LOVE 972最爱音乐会",
    desktop: {
      src: "/__l5e/assets-v1/a5f5609e-570a-4877-be00-09a6876e9548/27sg_love972_6bdd1361474d585fdbf2c512f9dd6183.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/53cbfb69-7af6-4e7d-bcaf-aeb50b8bdbcd/27sg_love972_003a80af863d0491006d65817ff66082.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_jasonleong",
    title: "In Laughing Memory",
    desktop: {
      src: "/__l5e/assets-v1/45e244a5-9a79-4e4c-b450-8e8e5da8b839/27sg_jasonleong_bea850690e27fcc5962535de874f0472.png",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/d0e16a05-227b-45c0-9ada-4db3d96e7fca/27sg_jasonleong_7e72e0f8241b897bd86aea6ad5e489a3.png",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_classics",
    title: "葉麗儀 × 陳潔靈《Timeless Classics 盛世经典演唱会》新加坡站",
    desktop: {
      src: "/__l5e/assets-v1/01f7c7da-3bdd-443f-9ddf-daed2c646be7/27sg_classics_f4c61e78e9c0e786dc266291b2938250.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/7bb49aaf-d906-4b75-b756-13c69c768601/27sg_classics_35105a63c7a13b6deab81de4b082e1e8.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_masiwei",
    title: "2027马思唯乐透人生巡回演唱会 – 新加坡 2027 MASIWEI THE LOTTERY TOUR - SINGAPORE",
    desktop: {
      src: "/__l5e/assets-v1/cf761c52-2b2c-4cd8-8c89-ab54c44fe794/27sg_masiwei_b0dbd6db425a012b27df65a8066da2f7.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/2fcdda6b-5c93-41b6-9909-0cf2a29dcc95/27sg_masiwei_1b8b19a980d1044053a557060e49b851.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_yellowcard",
    title: "YELLOWCARD LIVE IN SINGAPORE",
    desktop: {
      src: "/__l5e/assets-v1/2a0ea983-b395-4650-9c23-5c4f49854946/27sg_yellowcard_5332b0b9ff387a5842c7960242afd0fe.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/88a1e212-4ff0-40e9-b058-fb4d94727bc0/27sg_yellowcard_838bf2a948c9e53661eb72999b1f9191.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_tiffany",
    title: "Tiffany: 40th Anniversary Greatest Hits – Live in Singapore",
    desktop: {
      src: "/__l5e/assets-v1/05eada70-9773-468a-be0a-abcaec20f9f7/27sg_tiffany_fe68375e6eedac7a833c559e8f038417.png",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/f9efbc3f-824d-46c2-a828-d02bd75fc7d4/27sg_tiffany_f074969605fded35dec8677b986cc406.png",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_mothersday",
    title: "世上只有妈妈好演唱会 - 新加坡站",
    desktop: {
      src: "/__l5e/assets-v1/7c31f06e-c420-4457-ab85-de020b23cc00/27sg_mothersday_c12c012f2525c1cac1cfa602650f3847.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/0d79bfa9-d45a-4a5c-b05a-9e6ac6812440/27sg_mothersday_b3889b6fc588b6386859052b1156651c.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_minami",
    title: 'Minami "Timesick Traveler 2027" Asia Tour in Singapore',
    desktop: {
      src: "/__l5e/assets-v1/a8b5386f-25e5-4fe5-9690-208ab8e2c301/27sg_minami_e33f2d00acf61674976caa84186b4a78.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/77d4c8e8-85d3-4fcc-8c92-f2bb186c57db/27sg_minami_2cc6db2732e18ce37faf4085dd78225d.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_torikelly",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/7177d3ab-b16d-4e93-b96e-988574fcffa6/27sg_torikelly_756c0f6fb528dc16ed524518ae405820.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/ab50e5aa-4509-4eff-865a-ff292d1d40b8/27sg_torikelly_3a62098c70b9c4b66e8a09dda1dadc0c.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_songs4",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/180d4905-43b3-44d4-8461-cd08be2a665d/27sg_songs4_c6fda7eec46c1b7a9928fb74a577f971.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/9c50418c-33df-4f92-b726-2da61bd54f16/27sg_songs4_d8e0e8abcaa8142c7dcc7fa203c156f1.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_katseye",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/f8bb588f-b1f6-4852-b113-b213eb00499d/27sg_katseye_26d7b379d711ea183118a748585c74a9.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/e120ea7f-226a-4375-a19d-b4172959e997/27sg_katseye_9ac4f0414969b6249c0f10599d6fea9a.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_qwer",
    title: "QWER 2nd TOUR < ROCKATION : ROCKET LAUNCH!! > IN SINGAPORE",
    desktop: {
      src: "/__l5e/assets-v1/9e50affa-102d-4921-ace7-e158ed4d82b2/27sg_qwer_d9832f87af284f8a2af7e5f57f070abe.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/28dad34a-113a-4c40-88db-ed71ecafec7d/27sg_qwer_ecf46cbddd93529607ef663dfcb04487.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_garethgates",
    title: "[CANCELLED] Gareth Gates 25th Anniversary Live in Singapore",
    desktop: {
      src: "/__l5e/assets-v1/46617c86-933f-4099-ab92-2fae15ccf901/27sg_garethgates_76ee420c4ff80ffa3e705b84d3d45996.png",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/79507cba-7703-4fe2-9cd7-e82de38a2af2/27sg_garethgates_db055fb153805ab769267e954f95b7d3.png",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_doi",
    title: "Disney On Ice presents Let's Dance!",
    desktop: {
      src: "/__l5e/assets-v1/28b85d7a-38d7-4e4d-b8ce-e03d9911f3d0/27sg_doi_5bb7213155e5b4b675418945e92bcad0.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/b350500c-f78f-4a59-b632-4f3ce2f82aaf/27sg_doi_491e913c7f6d1dcb47915f1fae73ccc1.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_m2m",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/5e6b8982-01b5-4cca-bd5c-051b6fb27f21/27sg_m2m_62a9f0f345462b9f40c7cfc05cdd7675.png",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/0255e8b0-8114-41a8-9a2c-00ae5e219db2/27sg_m2m_0644aba8b9b7e7a03887dcae900bc830.png",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_brunomars",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/013c4ffc-2bac-4c82-9863-fbf03741887a/27sg_brunomars_4fc1168f3d661ebf32a5f8c17d69812e.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/feebd9a8-4de1-4b96-a740-877721e88b6e/27sg_brunomars_e5cba1fbfb8bd004c56e21006c3ba5a6.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_jaychou",
    title:
      "Jay Chou “Carnival Ⅱ” World Tour 2027 in Singapore 「晴天 新加坡 嘉年华Ⅱ」2027 周杰伦世界巡回演唱会",
    desktop: {
      src: "/__l5e/assets-v1/9ca3d31f-3e4f-4bd4-a9ec-d823e49ee1af/27sg_jaychou_a15dfff75d2381cdeb404b79d35922a6.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/6071faf2-fb9b-45e0-89f4-189773acea2a/27sg_jaychou_4d8121f6a218e6a48c175bf71df6655f.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_bbdb",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/4dd0f591-0c4b-4472-89e4-ce2b2e0b1a91/27sg_bbdb_d557f4289394bb179305514c16e7905d.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/fc87b9e9-1974-4d9e-8ba8-a39e17bf272e/27sg_bbdb_c6ff046226fae54636acb744c7783010.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_enhypen",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/9c7d8baf-ab9a-41f3-b484-28cb2c5d9a22/27sg_enhypen_d5682bd93f3d965ddc4f13b58fe88d27.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/3dfddf84-25c6-46c2-8ef6-3af34d615a5c/27sg_enhypen_1514409d8801a50f7191c2271fa9fb69.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_caoyang",
    title:
      "曹杨 Young「仅你可见 For Your Eyes Only」LIVE IN SINGAPORE Young “For Your Eyes Only” LIVE IN SINGAPORE",
    desktop: {
      src: "/__l5e/assets-v1/aeee5d6d-e8c7-4c8c-b158-dec5ce71783d/27sg_caoyang_d77416ff544deecd8dcdede73c376903.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/b4184d6a-8ace-4d34-a331-cbcf0f9e921a/27sg_caoyang_2f2aa42d8621b4d64ec835fade4f3a41.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_tayaworship",
    title: "TAYA: A Night Of Worship",
    desktop: {
      src: "/__l5e/assets-v1/a5b7f583-c04d-45f8-b925-3faa8bac7944/27sg_tayaworship_888b6c92c159734b71ef3ea7423a5904.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/8486a23c-a705-43b0-bac2-588dc0b7c7c5/27sg_tayaworship_68b401262da2e9a397a8353c75850f06.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_milet",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/002dc240-8fe6-4ecd-8b10-fec70afdcea2/27sg_milet_73e3d5d91b189a59c08b3ce415eb1b57.jpeg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/e929f48c-3966-45df-8eb7-527b36dde278/27sg_milet_8686d8f9f75910f344c052ac7fed01b8.jpeg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_westlife",
    title: "Westlife 25: The Anniversary World Tour",
    desktop: {
      src: "/__l5e/assets-v1/d692a0a9-b919-47f1-932e-f24393fc0e05/27sg_westlife_e049cd47902c7ce21a12e6e65923e5b6.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/ea0dc158-0adb-47aa-817a-e2dab70cde30/27sg_westlife_34b9ee6216adb3c8ce95b29561ab95c4.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_maroon5",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/b4e8f79d-de4b-4386-b3a8-2cbd04ee1985/27sg_maroon5_0eafa179c002652ae4db19da237f2b8c.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/d1efc1e0-5103-474e-b567-011b6c3c316c/27sg_maroon5_86a0ae1be2ddc78c97605fe0fc8931af.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_freyaskye",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/556cc8e9-c344-4c52-be23-bce36ef1bf3d/27sg_freyaskye_e4145155c133939d749791e2c7a54ddc.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/88b9aca0-763d-4361-8502-e4c6afe0a5f5/27sg_freyaskye_c1e2eb7b0d4e32446c4f4006a8ffa2af.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_dohkyungsoo",
    title: "2026 – 2027 DOH KYUNG SOO  CONCERT TOUR [DAY OFF] IN SINGAPORE",
    desktop: {
      src: "/__l5e/assets-v1/67e2620c-1d63-44d2-a01e-f54b8f4d7182/27sg_dohkyungsoo_f89f0b987de01d65461f30a09117b92a.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/4c39c8d0-6382-4ae0-b057-a6ce6f55924e/27sg_dohkyungsoo_56c0a44d5a0d279f12b2e484038735ad.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_kenshiyonezu",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/a8c5ce79-144d-4ee9-a831-0d65f8fbf5c5/27sg_kenshiyonezu_938f9ac6f8effbab2d99b685d7b061c9.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/a6046064-e2fc-489c-ab89-0d056539ae3f/27sg_kenshiyonezu_6be2c24f23e2c3a01ab67dd10fd9c917.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/26sg_feasthindia",
    title: ".Feast & Hindia Live in Singapore",
    desktop: {
      src: "/__l5e/assets-v1/23a8ab7c-5136-4ef6-a456-3cdec41455e2/26sg_feasthindia_2cc16a36306a97028f586f098afc0f94.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/82d97721-6d7c-4a52-9004-fbf0311309b4/26sg_feasthindia_4523af26073c0fd2fc75c4efa0258b75.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_straykids",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/bb0d20e0-6ad6-4325-a20d-3ec72ef92fae/27sg_straykids_9d992f1dfe2f9b831cb04bce93e17e82.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/5c2e96ee-7064-450b-8e66-a2e1819e4a52/27sg_straykids_22fc892fd35eade9b4de122c3a2d5b22.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_damienrice",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/f22af771-94a6-430f-97b5-4cab1312b4b3/27sg_damienrice_1a4a3594328802d889ad71649a950962.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/d61d2220-2877-44cd-a31b-5e2c294cf494/27sg_damienrice_fa0fac52f57894c2bc715d8f0da5f5c2.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_boynextdoor",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/4a5f6a9a-684b-4749-988d-df9c3fa2afb4/27sg_boynextdoor_10ddfde18fd789f52859148e5129f204.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/47d3f3f4-5b7e-4dec-b728-9a30c41b1ad0/27sg_boynextdoor_a19a11a7ae6df3ac6c1d90e0de443e4c.png",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_youngk",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/5e78a3ef-9757-4748-819d-cf3f98a39a68/27sg_youngk_4a44e16c7cff3eb221713d4f660bd881.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/52371807-c4a1-4f67-b48a-37380e84baec/27sg_youngk_54cf05d2e73ac050c08361b16c147c4a.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_yoasobi",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/1fb8dc43-d4ab-4472-8ba2-56ef1479b7dc/27sg_yoasobi_4f4111a505f8a2179f19e748fe316caf.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/6be004e9-b716-4a2b-9058-ceb02ab7d89d/27sg_yoasobi_251edffdf70886d340ed535d51b59650.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_siennaspiro",
    title: "Sienna Spiro: My House Tour",
    desktop: {
      src: "/__l5e/assets-v1/99e7647f-f298-4a17-a314-77095bf859fd/27sg_siennaspiro_f9c0255ad2ef773bc81e321fa2c9c6ba.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/8064a508-9972-46da-b53b-ef1da93f5ba3/27sg_siennaspiro_cc4d10fbb89b122d924b15961cb23dfc.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_ericmoo",
    title: "巫启贤《一起走过40的日子》演唱会 Eric Moo - Our Journey Through 40 Years Concert",
    desktop: {
      src: "/__l5e/assets-v1/93eb662a-2b43-4bda-bfcd-a421e54603f9/27sg_ericmoo_7554f4204c4add41cb59d2e9e7c241ba.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/828b7a57-4db5-4291-9e6e-87174034eb7e/27sg_ericmoo_dede578e858b048d3f059ca9d75cf990.jpg",
      w: 380,
      h: 200,
    },
  },
];

const TOP_PICKS: Banner[] = [
  {
    href: "/activity/detail/27sg_westlife",
    title: "Westlife 25: The Anniversary World Tour",
    desktop: {
      src: "/__l5e/assets-v1/d692a0a9-b919-47f1-932e-f24393fc0e05/27sg_westlife_e049cd47902c7ce21a12e6e65923e5b6.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/ea0dc158-0adb-47aa-817a-e2dab70cde30/27sg_westlife_34b9ee6216adb3c8ce95b29561ab95c4.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_rebels",
    title: "REBELS, The Musical",
    desktop: {
      src: "/__l5e/assets-v1/b2bb797d-cf1c-406f-a80d-827352592bc8/27sg_rebels_f346a1cf72d5d83fabd32d445506774d.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/74ec16c4-744c-4a19-a5b8-5bf9f2e346a5/27sg_rebels_8deeb6144887c65997ce1f4c0659887b.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_enhypen",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/9c7d8baf-ab9a-41f3-b484-28cb2c5d9a22/27sg_enhypen_d5682bd93f3d965ddc4f13b58fe88d27.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/3dfddf84-25c6-46c2-8ef6-3af34d615a5c/27sg_enhypen_1514409d8801a50f7191c2271fa9fb69.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_freyaskye",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/556cc8e9-c344-4c52-be23-bce36ef1bf3d/27sg_freyaskye_e4145155c133939d749791e2c7a54ddc.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/88b9aca0-763d-4361-8502-e4c6afe0a5f5/27sg_freyaskye_c1e2eb7b0d4e32446c4f4006a8ffa2af.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_maroon5",
    title: "",
    desktop: {
      src: "/__l5e/assets-v1/b4e8f79d-de4b-4386-b3a8-2cbd04ee1985/27sg_maroon5_0eafa179c002652ae4db19da237f2b8c.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/d1efc1e0-5103-474e-b567-011b6c3c316c/27sg_maroon5_86a0ae1be2ddc78c97605fe0fc8931af.jpg",
      w: 380,
      h: 200,
    },
  },
  {
    href: "/activity/detail/27sg_mothersday",
    title: "世上只有妈妈好演唱会 - 新加坡站",
    desktop: {
      src: "/__l5e/assets-v1/7c31f06e-c420-4457-ab85-de020b23cc00/27sg_mothersday_c12c012f2525c1cac1cfa602650f3847.jpg",
      w: 1150,
      h: 500,
    },
    mobile: {
      src: "/__l5e/assets-v1/0d79bfa9-d45a-4a5c-b05a-9e6ac6812440/27sg_mothersday_b3889b6fc588b6386859052b1156651c.jpg",
      w: 380,
      h: 200,
    },
  },
];

const UPCOMING: Card[] = [
  {
    href: "/activity/detail/26sg_bts",
    title: "BTS WORLD TOUR 'ARIRANG' IN SINGAPORE",
    img: {
      src: "/__l5e/assets-v1/ad8368e5-9904-44c2-984b-79d0d7faeecf/26sg_bts_89afc37be58aa7d3ccabefbfa1eabe86.jpg",
      w: 380,
      h: 200,
    },
    date: "17 Dec 2026 (Thu.) ~ 22 Dec 2026 (Tue.)",
  },
  {
    href: "/activity/detail/26sg_feasthindia",
    title: ".Feast & Hindia Live in Singapore",
    img: {
      src: "/__l5e/assets-v1/82d97721-6d7c-4a52-9004-fbf0311309b4/26sg_feasthindia_4523af26073c0fd2fc75c4efa0258b75.jpg",
      w: 380,
      h: 200,
    },
    date: "19 Dec 2026 (Sat.)",
  },
  {
    href: "/activity/detail/26sg_kavana",
    title: "[CANCELLED] KAVANA: Second Act Asia Tour 2026 in Singapore",
    img: {
      src: "/__l5e/assets-v1/8e39f8a0-8c78-41eb-aa48-40d4d511e435/26sg_kavana_df2bcf56d390d5158620962ae8ca2509.jpg",
      w: 380,
      h: 200,
    },
    date: "20 Dec 2026 (Sun.)",
  },
  {
    href: "/activity/detail/27sg_caoyang",
    title:
      "曹杨 Young「仅你可见 For Your Eyes Only」LIVE IN SINGAPORE Young “For Your Eyes Only” LIVE IN SINGAPORE",
    img: {
      src: "/__l5e/assets-v1/b4184d6a-8ace-4d34-a331-cbcf0f9e921a/27sg_caoyang_2f2aa42d8621b4d64ec835fade4f3a41.jpg",
      w: 380,
      h: 200,
    },
    date: "02 Jan 2027 (Sat.)",
  },
  {
    href: "/activity/detail/27sg_ericmoo",
    title: "巫启贤《一起走过40的日子》演唱会 Eric Moo - Our Journey Through 40 Years Concert",
    img: {
      src: "/__l5e/assets-v1/828b7a57-4db5-4291-9e6e-87174034eb7e/27sg_ericmoo_dede578e858b048d3f059ca9d75cf990.jpg",
      w: 380,
      h: 200,
    },
    date: "03 Jan 2027 (Sun.)",
  },
  {
    href: "/activity/detail/27sg_qwer",
    title: "QWER 2nd TOUR < ROCKATION : ROCKET LAUNCH!! > IN SINGAPORE",
    img: {
      src: "/__l5e/assets-v1/28dad34a-113a-4c40-88db-ed71ecafec7d/27sg_qwer_ecf46cbddd93529607ef663dfcb04487.jpg",
      w: 380,
      h: 200,
    },
    date: "08 Jan 2027 (Fri.) ~ 09 Jan 2027 (Sat.)",
  },
  {
    href: "/activity/detail/27sg_jaychou",
    title:
      "Jay Chou “Carnival Ⅱ” World Tour 2027 in Singapore 「晴天 新加坡 嘉年华Ⅱ」2027 周杰伦世界巡回演唱会",
    img: {
      src: "/__l5e/assets-v1/6071faf2-fb9b-45e0-89f4-189773acea2a/27sg_jaychou_4d8121f6a218e6a48c175bf71df6655f.jpg",
      w: 380,
      h: 200,
    },
    date: "08 Jan 2027 (Fri.) ~ 10 Jan 2027 (Sun.)",
  },
  {
    href: "/activity/detail/27sg_dohkyungsoo",
    title: "2026 – 2027 DOH KYUNG SOO  CONCERT TOUR [DAY OFF] IN SINGAPORE",
    img: {
      src: "/__l5e/assets-v1/4c39c8d0-6382-4ae0-b057-a6ce6f55924e/27sg_dohkyungsoo_56c0a44d5a0d279f12b2e484038735ad.jpg",
      w: 380,
      h: 200,
    },
    date: "09 Jan 2027 (Sat.)",
  },
  {
    href: "/activity/detail/27sg_siennaspiro",
    title: "Sienna Spiro: My House Tour",
    img: {
      src: "/__l5e/assets-v1/8064a508-9972-46da-b53b-ef1da93f5ba3/27sg_siennaspiro_cc4d10fbb89b122d924b15961cb23dfc.jpg",
      w: 380,
      h: 200,
    },
    date: "11 Jan 2027 (Mon.)",
  },
  {
    href: "/activity/detail/27sg_westlife",
    title: "Westlife 25: The Anniversary World Tour",
    img: {
      src: "/__l5e/assets-v1/ea0dc158-0adb-47aa-817a-e2dab70cde30/27sg_westlife_34b9ee6216adb3c8ce95b29561ab95c4.jpg",
      w: 380,
      h: 200,
    },
    date: "16 Jan 2027 (Sat.) ~ 18 Jan 2027 (Mon.)",
  },
  {
    href: "/activity/detail/27sg_garethgates",
    title: "[CANCELLED] Gareth Gates 25th Anniversary Live in Singapore",
    img: {
      src: "/__l5e/assets-v1/79507cba-7703-4fe2-9cd7-e82de38a2af2/27sg_garethgates_db055fb153805ab769267e954f95b7d3.png",
      w: 380,
      h: 200,
    },
    date: "22 Jan 2027 (Fri.)",
  },
  {
    href: "/activity/detail/27sg_tayaworship",
    title: "TAYA: A Night Of Worship",
    img: {
      src: "/__l5e/assets-v1/8486a23c-a705-43b0-bac2-588dc0b7c7c5/27sg_tayaworship_68b401262da2e9a397a8353c75850f06.jpg",
      w: 380,
      h: 200,
    },
    date: "22 Jan 2027 (Fri.)",
  },
];

const LATEST: Card[] = [
  {
    href: "/activity/detail/27sg_enwangyien",
    title:
      "EN【LISTEN】World Tour Concert in Singapore EN 王翊恩【LISTEN】世界巡回演唱会 之新加坡站",
    img: {
      src: "/__l5e/assets-v1/3587291d-778b-4195-aad6-88078cfea256/27sg_enwangyien_e8d2578f491baec9c0e68236bb341be1.png",
      w: 380,
      h: 200,
    },
    date: "24 Jan 2027 (Sun.)",
  },
  {
    href: "/activity/detail/27sg_rebels",
    title: "REBELS, The Musical",
    img: {
      src: "/__l5e/assets-v1/74ec16c4-744c-4a19-a5b8-5bf9f2e346a5/27sg_rebels_8deeb6144887c65997ce1f4c0659887b.jpg",
      w: 380,
      h: 200,
    },
    date: "05 Feb 2027 (Fri.)",
  },
  {
    href: "/activity/detail/27sg_masiwei",
    title: "2027马思唯乐透人生巡回演唱会 – 新加坡 2027 MASIWEI THE LOTTERY TOUR - SINGAPORE",
    img: {
      src: "/__l5e/assets-v1/2fcdda6b-5c93-41b6-9909-0cf2a29dcc95/27sg_masiwei_1b8b19a980d1044053a557060e49b851.jpg",
      w: 380,
      h: 200,
    },
    date: "13 Feb 2027 (Sat.)",
  },
  {
    href: "/activity/detail/27sg_love972",
    title: "LOVE 972最爱音乐会",
    img: {
      src: "/__l5e/assets-v1/53cbfb69-7af6-4e7d-bcaf-aeb50b8bdbcd/27sg_love972_003a80af863d0491006d65817ff66082.jpg",
      w: 380,
      h: 200,
    },
    date: "27 Jan 2027 (Wed.)",
  },
  {
    href: "/activity/detail/27sg_minami",
    title: 'Minami "Timesick Traveler 2027" Asia Tour in Singapore',
    img: {
      src: "/__l5e/assets-v1/77d4c8e8-85d3-4fcc-8c92-f2bb186c57db/27sg_minami_2cc6db2732e18ce37faf4085dd78225d.jpg",
      w: 380,
      h: 200,
    },
    date: "05 Mar 2027 (Fri.)",
  },
  {
    href: "/activity/detail/27sg_yellowcard",
    title: "YELLOWCARD LIVE IN SINGAPORE",
    img: {
      src: "/__l5e/assets-v1/88a1e212-4ff0-40e9-b058-fb4d94727bc0/27sg_yellowcard_838bf2a948c9e53661eb72999b1f9191.jpg",
      w: 380,
      h: 200,
    },
    date: "20 Apr 2027 (Tue.)",
  },
  {
    href: "/activity/detail/27sg_classics",
    title: "葉麗儀 × 陳潔靈《Timeless Classics 盛世经典演唱会》新加坡站",
    img: {
      src: "/__l5e/assets-v1/7bb49aaf-d906-4b75-b756-13c69c768601/27sg_classics_35105a63c7a13b6deab81de4b082e1e8.jpg",
      w: 380,
      h: 200,
    },
    date: "21 Feb 2027 (Sun.)",
  },
  {
    href: "/activity/detail/27sg_jasonleong",
    title: "In Laughing Memory",
    img: {
      src: "/__l5e/assets-v1/d0e16a05-227b-45c0-9ada-4db3d96e7fca/27sg_jasonleong_7e72e0f8241b897bd86aea6ad5e489a3.png",
      w: 380,
      h: 200,
    },
    date: "03 Apr 2027 (Sat.)",
  },
  {
    href: "/activity/detail/27sg_tiffany",
    title: "Tiffany: 40th Anniversary Greatest Hits – Live in Singapore",
    img: {
      src: "/__l5e/assets-v1/f9efbc3f-824d-46c2-a828-d02bd75fc7d4/27sg_tiffany_f074969605fded35dec8677b986cc406.png",
      w: 380,
      h: 200,
    },
    date: "19 Feb 2027 (Fri.)",
  },
  {
    href: "/activity/detail/27sg_mothersday",
    title: "世上只有妈妈好演唱会 - 新加坡站",
    img: {
      src: "/__l5e/assets-v1/0d79bfa9-d45a-4a5c-b05a-9e6ac6812440/27sg_mothersday_b3889b6fc588b6386859052b1156651c.jpg",
      w: 380,
      h: 200,
    },
    date: "08 May 2027 (Sat.)",
  },
  {
    href: "/activity/detail/26sg_bts",
    title: "BTS WORLD TOUR 'ARIRANG' IN SINGAPORE",
    img: {
      src: "/__l5e/assets-v1/ad8368e5-9904-44c2-984b-79d0d7faeecf/26sg_bts_89afc37be58aa7d3ccabefbfa1eabe86.jpg",
      w: 380,
      h: 200,
    },
    date: "17 Dec 2026 (Thu.) ~ 22 Dec 2026 (Tue.)",
  },
  {
    href: "/activity/detail/27sg_doi",
    title: "Disney On Ice presents Let's Dance!",
    img: {
      src: "/__l5e/assets-v1/b350500c-f78f-4a59-b632-4f3ce2f82aaf/27sg_doi_491e913c7f6d1dcb47915f1fae73ccc1.jpg",
      w: 380,
      h: 200,
    },
    date: "13 Mar 2027 (Sat.) ~ 21 Mar 2027 (Sun.)",
  },
];

const VENUES: Card[] = [
  {
    href: "/venues/apex-expo",
    title: "Apex @ EXPO",
    img: {
      src: "/__l5e/assets-v1/ef6b05e4-ae71-4155-81d4-31b7be046dfd/image_922f962bb22debf0ed245d4119ac4a94.jpg",
      w: 180,
      h: 180,
    },
  },
  {
    href: "/venues/national-stadium",
    title: "National Stadium",
    img: {
      src: "/__l5e/assets-v1/bd8596f2-8606-4e40-8902-b81e25107df3/image_50819ae078f604ae8861ef012bd371fc.jpg",
      w: 180,
      h: 180,
    },
  },
  {
    href: "/venues/singapore-indoor-stadium",
    title: "Singapore Indoor Stadium",
    img: {
      src: "/__l5e/assets-v1/5ddc7db1-d706-4810-980d-777c90257f82/image_9fdc9fcb3412c77fea4c2c36b10e07b9.jpg",
      w: 180,
      h: 180,
    },
  },
  {
    href: "/venues/the-star-performing-arts-centre-star-theatre",
    title: "The Star Performing Arts Centre | Star Theatre",
    img: {
      src: "/__l5e/assets-v1/223f914a-f48a-48a4-af0e-ca9e6aba82d8/image_155829ba6ef9fa9cb0472ab4f12c4ef9.jpg",
      w: 180,
      h: 180,
    },
  },
  {
    href: "/venues/capitol-theatre",
    title: "Capitol Theatre",
    img: {
      src: "/__l5e/assets-v1/67fdfc28-7910-4e5a-900e-9d9f88cacdd7/image_08f7f82dd2cea01d8a705d7001a858f1.jpg",
      w: 180,
      h: 180,
    },
  },
  {
    href: "/venues/esplanade-theatre",
    title: "Esplanade Theatre ",
    img: {
      src: "/__l5e/assets-v1/d51d244f-29e4-4e69-b1bc-674b276ac390/image_5edb916f6355fdaf98f6031182fd532c.jpg",
      w: 180,
      h: 180,
    },
  },
];

const CATEGORIES = [
  { id: "3", href: "/categories/concerts", label: "Concerts" },
  { id: "4", href: "/categories/sports", label: "Sports" },
  { id: "38", href: "/categories/arts-theatre-comedy", label: "Arts, Theatre & Comedy" },
  { id: "39", href: "/categories/family-entertainment", label: "Family Entertainment" },
];

const HELP_URL = "https://help.ticketmaster.sg/";
const LOGO = "/site-assets/images/logo/internet.svg";
const NO_IMAGE = "/site-assets/images/no-image1.png";
const SITE_CSS = [
  "owl.carousel.min",
  "owl.theme.default.min",
  "bootstrap.min",
  "iv_style",
  "ui-responsive",
  "image-stacked",
  "override",
  "local-fixes",
];

const CHEVRON =
  "M6.99 9.16a.6.6 0 00-.4-.16.6.6 0 00-.42.16.5.5 0 00-.17.37c0 .14.07.28.17.37l5.45 4.92c.04.06.09.1.15.15.14.05.3.05.44 0a.6.6 0 00.18-.11l5.45-4.92a.5.5 0 00.16-.37.5.5 0 00-.16-.37.6.6 0 00-.41-.16.6.6 0 00-.41.16l-5.03 4.46-5-4.5z";
const BUBBLE =
  "M9.93 16.41c.23-.35.75-1.26.74-1.24.31-.48.85-.7 1.35-.7h6c.3 0 .48-.18.48-.48V7.01c0-.31-.19-.51-.49-.51H6c-.3 0-.49.2-.49.5v7c0 .3.18.47.49.47h1.78c.87 0 1.04.51 1.1 1.8l.02.4v.05c0 .4.01.59.04.73a3 3 0 001-1.04zm-3.94-.94c-.86 0-1.49-.62-1.49-1.48V7.01c0-.86.63-1.51 1.49-1.51H18c.86 0 1.49.65 1.49 1.5v7c0 .85-.63 1.47-1.48 1.47h-6c-.19 0-.41.09-.51.24.03-.05-.5.87-.75 1.26-.65.96-1.28 1.53-2.02 1.53-.46 0-.7-.33-.78-.8a5.38 5.38 0 01-.07-.96v-.05l-.02-.37c-.03-.7-.08-.85-.1-.85H6z";

const TITLE = "Tickets | Sports, Concerts, Festivals | Ticketmaster SG";
const DESCRIPTION =
  "Discover events | Buy tickets for Sports, Festivals and Music | Event listings | Venue info and much more!";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@100..900&display=swap",
      },
      ...SITE_CSS.map((name) => ({ rel: "stylesheet", href: `/site-assets/css/${name}.css` })),
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en-SG" } } },
  component: Index,
});

function Chevron({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      width="1.5em"
      height="1.5em"
      viewBox="0 0 24 24"
    >
      <path d={CHEVRON} />
    </svg>
  );
}

function imageFallback(event: SyntheticEvent<HTMLImageElement>) {
  if (!event.currentTarget.src.endsWith(NO_IMAGE)) event.currentTarget.src = NO_IMAGE;
}

function EventCards({ cards }: { cards: Card[] }) {
  return (
    <div className="row">
      {cards.map((card) => (
        <div key={card.href} className="col-lg-4 col-md-4 col-sm-6 col-xs-12 col-12 eventContainer">
          <div className="thumbnails">
            <a className="" href={card.href}>
              <div className="thumb-shadow">
                <img
                  src={card.img.src}
                  width={card.img.w}
                  height={card.img.h}
                  loading="lazy"
                  alt={card.title}
                  title={card.title}
                  onError={imageFallback}
                />
                <Chevron className="gmoWZn" />
              </div>
              <div className="data">
                <div className="date">{card.date}</div>
                <div className="multi_ellipsis">{card.title}</div>
              </div>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

function BannerCarousel() {
  const count = BANNERS.length;
  const [mounted, setMounted] = useState(false);
  // Position in the rendered list: once mounted it is [last clone, ...slides, first clone].
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [offset, setOffset] = useState<number | null>(null);
  const [resizeTick, setResizeTick] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    setPos(1);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    const outer = outerRef.current;
    const observer = new ResizeObserver(() => setResizeTick((tick) => tick + 1));
    if (outer) observer.observe(outer);
    return () => {
      query.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    if (!mounted) return;
    const item = stageRef.current?.children[pos];
    if (item instanceof HTMLElement) setOffset(item.offsetLeft + item.offsetWidth / 2);
  }, [mounted, pos, resizeTick]);

  useEffect(() => {
    if (!playing || hovered || !mounted) return;
    const id = setInterval(() => {
      setAnimate(true);
      setPos((p) => Math.min(p + 1, count + 1));
    }, 5000);
    return () => clearInterval(id);
  }, [playing, hovered, mounted, count]);

  const go = (next: number) => {
    setAnimate(true);
    setPos(Math.max(0, Math.min(next, count + 1)));
  };

  const settle = () => {
    if (pos === 0) {
      setAnimate(false);
      setPos(count);
    } else if (pos === count + 1) {
      setAnimate(false);
      setPos(1);
    }
  };

  const slides = mounted
    ? [BANNERS[count - 1], ...BANNERS, BANNERS[0]].filter((b): b is Banner => b !== undefined)
    : BANNERS;
  const current = mounted ? (pos - 1 + count) % count : 0;

  return (
    <div
      id="ad"
      className="owl-carousel owl-banner owl-theme owl-loaded owl-drag"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured events"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="owl-stage-outer" ref={outerRef}>
        <div
          className={
            "owl-stage" +
            (offset === null
              ? " -translate-x-[calc(50vw-20px)] md:-translate-x-[360px] lg:-translate-x-[440px] min-[1600px]:-translate-x-[569.5px]"
              : "")
          }
          ref={stageRef}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget) settle();
          }}
          style={{
            display: "flex",
            width: "max-content",
            marginLeft: "50%",
            transition: animate ? "transform 0.3s ease" : "none",
            ...(offset === null ? {} : { transform: `translate3d(${-offset}px, 0px, 0px)` }),
          }}
        >
          {slides.map((banner, i) => {
            const isCurrent = mounted ? i === pos : i === 0;
            const isClone = mounted && (i === 0 || i === count + 1);
            const near = mounted ? Math.abs(i - pos) <= 1 : i <= 1;
            return (
              <div
                key={(isClone ? "clone-" : "") + i}
                className={
                  "owl-item max-md:w-[calc(100vw-40px)]" + (isCurrent ? " active center" : "")
                }
                style={{ marginRight: 10, float: "none", flex: "none" }}
                aria-hidden={isCurrent ? undefined : true}
              >
                <div>
                  <a
                    className="visible-desktop"
                    href={banner.href}
                    title={banner.title}
                    tabIndex={isCurrent ? undefined : -1}
                  >
                    <img
                      src={banner.desktop.src}
                      width={banner.desktop.w}
                      height={banner.desktop.h}
                      style={{ height: "auto" }}
                      alt={banner.title}
                      loading={near ? "eager" : "lazy"}
                      fetchPriority={isCurrent ? "high" : "low"}
                    />
                  </a>
                  <a
                    className="hidden-desktop"
                    href={banner.href}
                    title={banner.title}
                    tabIndex={isCurrent ? undefined : -1}
                  >
                    <img
                      src={banner.mobile.src}
                      width={banner.mobile.w}
                      height={banner.mobile.h}
                      style={{ height: "auto" }}
                      alt={banner.title}
                      loading={near ? "eager" : "lazy"}
                      fetchPriority={isCurrent ? "high" : "low"}
                    />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className={"owl-nav" + (narrow ? " disabled" : "")}>
        <button
          type="button"
          role="presentation"
          className="owl-prev"
          aria-label="Previous banner"
          style={{ opacity: hovered ? 1 : 0.3 }}
          onClick={() => go(pos - 1)}
        >
          <span />
        </button>
        <button
          type="button"
          role="presentation"
          className="owl-next"
          aria-label="Next banner"
          style={{ opacity: hovered ? 1 : 0.3 }}
          onClick={() => go(pos + 1)}
        >
          <span />
        </button>
      </div>
      <div className="owl-dots">
        {BANNERS.map((banner, i) => (
          <button
            key={banner.href}
            type="button"
            className={"owl-dot" + (i === current ? " active" : "")}
            aria-label={`Go to banner ${i + 1}`}
            aria-current={i === current ? "true" : undefined}
            onClick={() => go(i + 1)}
          >
            <span />
          </button>
        ))}
      </div>
      <button
        type="button"
        className="mx-auto mt-2 block text-sm underline"
        onClick={() => setPlaying((p) => !p)}
      >
        {playing ? "Pause banners" : "Play banners"}
      </button>
    </div>
  );
}

function Index() {
  const [locOpen, setLocOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [navCatOpen, setNavCatOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchFocus, setSearchFocus] = useState(false);
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"upcoming" | "latest">("upcoming");
  const [footerOpen, setFooterOpen] = useState<string | null>(null);
  const searchRef = useRef<HTMLUListElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const overlayOpen = locOpen || navOpen;

  const closeOverlays = () => {
    setLocOpen(false);
    setNavOpen(false);
    returnFocusRef.current?.focus();
    returnFocusRef.current = null;
  };

  const toggleLocation = (panel: "country" | "lang" | null, trigger: HTMLElement | null) => {
    if (locOpen) {
      closeOverlays();
      return;
    }
    returnFocusRef.current = trigger;
    setCountryOpen(panel === "country");
    setLangOpen(panel === "lang");
    setNavOpen(false);
    setLocOpen(true);
  };

  const toggleNav = (trigger: HTMLElement | null) => {
    if (navOpen) {
      closeOverlays();
      return;
    }
    returnFocusRef.current = trigger;
    setLocOpen(false);
    setNavOpen(true);
  };

  useEffect(() => {
    document.body.classList.toggle("modal-open", overlayOpen);
    return () => document.body.classList.remove("modal-open");
  }, [overlayOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setCatOpen(false);
      setMoreOpen(false);
      setSearchFocus(false);
      if (overlayOpen) closeOverlays();
    };
    const onPointer = (event: MouseEvent) => {
      if (event.target instanceof Node && !searchRef.current?.contains(event.target)) {
        setSearchFocus(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mouseup", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mouseup", onPointer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [overlayOpen]);

  const goSearch = () => {
    const keyword = search.trim();
    if (keyword.includes("/")) {
      window.alert("Please do not use / in your search keywords.");
      return;
    }
    window.location.href = `/activity/${encodeURIComponent(keyword)}`;
  };

  const footerToggle = (id: string, label: string) => (
    <>
      <span className="d-none d-md-block togglebtn">{label}</span>{" "}
      <a
        className="d-block d-md-none togglebtn"
        role="button"
        href={`#${id}`}
        aria-expanded={footerOpen === id}
        aria-controls={id}
        onClick={(event) => {
          event.preventDefault();
          setFooterOpen(footerOpen === id ? null : id);
        }}
      >
        {" "}
        {label}{" "}
        <svg
          className="arrowDown"
          aria-hidden="true"
          focusable="false"
          width="1.5em"
          height="1.5em"
          style={{ transform: footerOpen === id ? "rotate(180deg)" : "none" }}
        >
          <path d={CHEVRON} />
        </svg>{" "}
      </a>
    </>
  );
  const footerList = (id: string) => "footer-link collapse" + (footerOpen === id ? " show" : "");

  return (
    <div className="main-wrapper">
      {/* HEADER */}
      <header id="header" className="header clearfix">
        {/* NAVBAR */}
        <div className="darkBg">
          <div className="container-lg">
            <div className="row justify-content-start navbar-location">
              <div className="col d-flex">
                <button
                  type="button"
                  className={"location-toggle" + (locOpen ? "" : " collapsed")}
                  aria-label="Location: Singapore"
                  aria-expanded={locOpen}
                  onClick={(event) => toggleLocation("country", event.currentTarget)}
                >
                  <img
                    className="countrySVG"
                    src="/site-assets/images/flags/sg.svg"
                    alt=""
                    aria-hidden="true"
                  />
                  <span>SG</span>
                </button>
                <button
                  type="button"
                  className="location-toggle"
                  aria-label="Language: English"
                  aria-expanded={locOpen}
                  onClick={(event) => toggleLocation("lang", event.currentTarget)}
                >
                  <svg
                    className="BaseSvg-sc-9y47q5-0 CompassArrowIcon___StyledBaseSvg-gu8gxz-0 sfxrJ"
                    aria-hidden="true"
                    focusable="false"
                    width="1.5em"
                    height="1.5em"
                    viewBox="0 0 24 24"
                  >
                    <path d={BUBBLE} />
                  </svg>
                  <span>EN</span>
                </button>
              </div>
              <div id="topbar-nav" className="col justify-content-end align-items-center">
                <a href={HELP_URL}>Help</a>
              </div>
            </div>
            <div
              id="overlayLocation"
              style={{ display: overlayOpen ? "block" : "none" }}
              onClick={closeOverlays}
            />
            <div
              id="myLoc"
              className={"sidenav" + (locOpen ? " showing" : "")}
              role="dialog"
              aria-label="Location"
              aria-hidden={!locOpen}
              inert={!locOpen}
            >
              <div className="myLocContainer">
                <div className="sidenavcontent">
                  <h2 className="locHeader">
                    <button
                      type="button"
                      className="locCloseBtn"
                      data-testid="panelBack"
                      aria-label="Back"
                      onClick={closeOverlays}
                    >
                      <Chevron className="arrowClose" />
                    </button>
                    Location
                  </h2>
                  <div className="mainLocPanel">
                    <div className="locPanel">
                      <div className={"countryList" + (countryOpen ? " opened" : "")}>
                        <button
                          type="button"
                          aria-expanded={countryOpen}
                          className={"yxcv5q-1" + (countryOpen ? " currentSelected" : "")}
                          onClick={() => setCountryOpen(!countryOpen)}
                        >
                          <div className="yxcv5q-2 currentFlag">
                            <img
                              className="sc-1mf0slz-0 jnlEsB sc-1qfebe8-1 cbZHih"
                              src="/site-assets/images/flags/sg.svg"
                              alt=""
                            />
                          </div>
                          <span className="currentCountry">Singapore</span>
                        </button>
                        <div
                          className={"overseasList" + (countryOpen ? "" : " d-none")}
                          id="overseasList"
                        >
                          <div className="locList">
                            {COUNTRIES.map((country) => (
                              <a
                                key={country.href}
                                className="yxcv5q-10-a ixkCki"
                                href={country.href}
                                aria-current="false"
                              >
                                <div className="yxcv5q-11 ieQaMD" lang={country.lang}>
                                  <img
                                    className="sc-1mf0slz-0 jnlEsB sc-1qfebe8-1 cbZHih"
                                    src={country.flag}
                                    alt=""
                                    loading="lazy"
                                  />
                                  {country.name}
                                </div>
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="locPanel">
                      <div className={"countryList" + (langOpen ? " opened" : "")}>
                        <button
                          type="button"
                          aria-expanded={langOpen}
                          className={"yxcv5q-1" + (langOpen ? " currentSelected" : "")}
                          onClick={() => setLangOpen(!langOpen)}
                        >
                          <div className="yxcv5q-2 currentFlag">
                            <svg
                              className="BaseSvg-sc-9y47q5-0 SpeechBubbleIcon___StyledBaseSvg-sc-1s5o0cx-0 jPYCbF"
                              aria-hidden="true"
                              focusable="false"
                              width="1.5em"
                              height="1.5em"
                              viewBox="0 0 24 24"
                            >
                              <path d={BUBBLE} />
                            </svg>
                          </div>
                          <span className="yxcv5q-3 currentLabel">Language</span>
                          <span className="currentCountry">English</span>
                          <Chevron
                            className="BaseSvg-sc-9y47q5-0 ChevronIcon___StyledBaseSvg-sc-18akie4-0 eQMPXe yxcv5q-6 chZcwd"
                            style={{ transform: langOpen ? "rotate(180deg)" : "none" }}
                          />
                        </button>
                        <div
                          className={"overseasList" + (langOpen ? "" : " d-none")}
                          id="languageList"
                        >
                          <div className="locList">
                            <a
                              className="yxcv5q-10-a ixkCki"
                              href="/home/home?lang=en-SG"
                              aria-current="true"
                            >
                              <div className="yxcv5q-11 ieQaMD" lang="en-SG">
                                English
                              </div>
                              <svg
                                className="BaseSvg-sc-9y47q5-0 CheckmarkIcon___StyledBaseSvg-sc-1oi9407-0 jMrIus yxcv5q-7 gwhZoc"
                                aria-hidden="true"
                                focusable="false"
                                width="1.25em"
                                height="1.25em"
                                viewBox="0 0 24 24"
                              >
                                <path d="M22.72 4.7l-.4-.42a.93.93 0 00-1.34 0L8.5 17.03l-5.38-5.7a.93.93 0 00-1.36 0l-.49.5a1 1 0 000 1.35l6 6.3a1.7 1.7 0 002.45 0l13-13.41c.37-.38.37-1 0-1.37" />
                              </svg>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <nav id="bs-navbar" className="navbar navbar-expand navbar-default nav-line">
          <div className="container-lg flex-row flex-wrap">
            <div className="d-flex logoContainer">
              <button
                type="button"
                className="navbar-toggler"
                aria-label="Menu"
                aria-expanded={navOpen}
                aria-controls="bs-navbar2"
                onClick={(event) => toggleNav(event.currentTarget)}
              >
                <svg
                  aria-hidden="true"
                  focusable="false"
                  width="1.5em"
                  height="1.5em"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 4.5h18v3H3v-3zm0 6h18v3H3v-3zm0 6h18v3H3v-3z" fill="#ffffff" />
                </svg>
              </button>
              <a id="logoLink" href="/">
                <img className="navbar-brand " src={LOGO} alt="Logo" />
                <span className="alttext">Home page</span>
              </a>
            </div>
            <div className="collapse navbar-collapse justify-content-end">
              <ul className="navbar-nav me-auto">
                <li>
                  <button
                    type="button"
                    className="navbar-toggle"
                    aria-label="Close menu"
                    onClick={(event) => toggleNav(event.currentTarget)}
                  >
                    <Chevron />
                  </button>
                  Menu
                </li>
                <li id="activity" className="nav-item accessible-megamenu-top-nav-item">
                  <a className="en " href="/activity">
                    Events
                  </a>
                </li>
                <li
                  id="Categories"
                  className={
                    "nav-item accessible-megamenu-top-nav-item" + (catOpen ? " opened-menu" : "")
                  }
                  onMouseEnter={() => setCatOpen(true)}
                  onMouseLeave={() => setCatOpen(false)}
                >
                  <button
                    type="button"
                    className="moreBtn"
                    aria-expanded={catOpen}
                    onClick={() => setCatOpen(!catOpen)}
                  >
                    Categories
                  </button>
                  <div className="catList" style={{ display: catOpen ? "flex" : "none" }}>
                    <ul className="whiteBox">
                      {CATEGORIES.map((c) => (
                        <li
                          key={c.id}
                          id={c.id}
                          className="nav-item accessible-megamenu-top-nav-item"
                        >
                          <a className="en " href={c.href}>
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
                <li id="Venues" className="nav-item accessible-megamenu-top-nav-item">
                  <a className="en " href="/venues">
                    Venues
                  </a>
                </li>
                <li id="Help" className="nav-item accessible-megamenu-top-nav-item">
                  <a className="en " href={HELP_URL}>
                    Help
                  </a>
                </li>
                <li
                  id="moreMenu"
                  className={
                    "nav-item accessible-megamenu-top-nav-item" + (moreOpen ? " opened-menu" : "")
                  }
                  onMouseEnter={() => setMoreOpen(true)}
                  onMouseLeave={() => setMoreOpen(false)}
                >
                  <button
                    type="button"
                    className="moreBtn"
                    aria-expanded={moreOpen}
                    onClick={() => setMoreOpen(!moreOpen)}
                  >
                    More
                  </button>
                  <div id="megaMenuContainer" style={{ display: moreOpen ? "flex" : "none" }}>
                    <div id="megaMenu" className="megaList">
                      <ul className="whiteBox">
                        <li
                          id="megaCategories"
                          className="nav-item accessible-megamenu-top-nav-item"
                        >
                          <a className="en" href="/categories">
                            <strong>Categories</strong>
                            <Chevron className="eQMPXe lh3nx1-6 elqISe" />
                          </a>
                        </li>
                        <li id="megaVenues" className="nav-item accessible-megamenu-top-nav-item">
                          <a className="en " href="/venues">
                            Venues
                          </a>
                        </li>
                        <li id="megaHelp" className="nav-item accessible-megamenu-top-nav-item">
                          <a className="en " href={HELP_URL}>
                            Help
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div className="megaList">
                      <ul className="whiteBox">
                        {CATEGORIES.map((c) => (
                          <li key={c.id} className="nav-item accessible-megamenu-top-nav-item">
                            <a className="en" href={c.href}>
                              {c.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              </ul>
              <ul className="nav-info searchContainer " ref={searchRef}>
                <li className="searchBox">
                  <div className={"input-group" + (searchFocus ? " textFocus" : "")}>
                    <input
                      type="text"
                      id="txt_search"
                      className="search-input"
                      placeholder="Search by Event"
                      aria-label="Search by Event"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      onFocus={() => setSearchFocus(true)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") goSearch();
                      }}
                    />
                    <div className="input-group-append">
                      <button
                        type="reset"
                        className="clearSearch"
                        style={{ display: searchFocus && search ? "block" : "none" }}
                        onClick={() => setSearch("")}
                      >
                        <svg
                          className="staticMode"
                          aria-hidden="true"
                          focusable="false"
                          width="1em"
                          height="1em"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 1C5.95 1 1 5.95 1 12s4.95 11 11 11 11-4.95 11-11S18.05 1 12 1zm4.8 13.9l-1.9 1.9-2.9-2.88-2.9 2.89-1.9-1.92L10.07 12 7.2 9.1l1.92-1.9L12 10.07l2.9-2.89 1.9 1.92-2.87 2.9 2.89 2.9z" />
                        </svg>
                        <span className="sc-1b3hien-4 eJlxQm">Clear</span>
                      </button>
                      <button
                        type="button"
                        className="search-btn"
                        aria-label="Search"
                        onClick={goSearch}
                      >
                        <svg
                          aria-hidden="true"
                          focusable="false"
                          width="1.5em"
                          height="1.5em"
                          viewBox="0 0 24 24"
                        >
                          <path d="M15.56 14.35l5.19 5.19a.86.86 0 01-1.21 1.2l-5.2-5.18a7.02 7.02 0 111.22-1.21zm-.23-4.33a5.31 5.31 0 10-10.62 0 5.31 5.31 0 0010.62 0z" />
                        </svg>
                      </button>
                    </div>
                    <div
                      className="searchResultBox"
                      style={{
                        display: searchFocus && search.trim().length === 1 ? "block" : "none",
                      }}
                    >
                      <h4 className="searchTitle">Type at least 2 characters</h4>
                      <ul id="searchResult" className="whiteBox" />
                    </div>
                  </div>
                </li>
              </ul>
              <ul className="nav-info">
                <li className="account-login text-center dropdown">
                  <a href="/login">
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      width="24px"
                      height="24px"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18.7a8.7 8.7 0 01-5.62-2.06l.07-.09c1.19-1.48 2.9-2.12 5.55-2.12s4.38.63 5.58 2.09l.07.09A8.66 8.66 0 0112 20.7zm6.51-2.95l-.05-.06C17 16 14.87 15.16 12 15.16S7 16 5.53 17.69v.06a8.71 8.71 0 1113 0z M12 6a4 4 0 104 4 4 4 0 00-4-4zm0 6.7a2.7 2.7 0 112.7-2.7 2.7 2.7 0 01-2.7 2.7z"
                        fill="#FFFFFF"
                      />
                    </svg>
                    <span>Sign In/Register</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <nav
          id="bs-navbar2"
          className={"sidenav" + (navOpen ? " showing" : "")}
          aria-label="Menu"
          aria-hidden={!navOpen}
          inert={!navOpen}
        >
          <ul className="nav navbar-nav">
            <li>
              <button
                type="button"
                className="navbar-toggle"
                aria-label="Close menu"
                onClick={closeOverlays}
              >
                <Chevron />
              </button>
              Menu
            </li>
            <li id="slideActivity" className="nav-item accessible-megamenu-top-nav-item">
              <a className="en" href="/activity">
                Events
              </a>
            </li>
            <li
              className={
                "nav-item accessible-megamenu-top-nav-item has-submenu" +
                (navCatOpen ? " opened" : "")
              }
            >
              <div
                role="button"
                tabIndex={0}
                aria-expanded={navCatOpen}
                onClick={() => setNavCatOpen(!navCatOpen)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setNavCatOpen(!navCatOpen);
                  }
                }}
              >
                Categories
              </div>
              <Chevron
                className="arrowDown"
                style={{ transform: navCatOpen ? "rotate(180deg)" : "none", pointerEvents: "none" }}
              />
              <ul className={"submenu submenu-genre" + (navCatOpen ? "" : " d-none")}>
                {CATEGORIES.map((c) => (
                  <li key={c.id} className="en">
                    <a className="en " href={c.href}>
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item accessible-megamenu-top-nav-item">
              <a className="en " href="/venues">
                Venues
              </a>
            </li>
            <li className="nav-item accessible-megamenu-top-nav-item">
              <a className="en " href={HELP_URL}>
                Help
              </a>
            </li>
          </ul>
          <ul className="nav navbar-nav bottom-nav">
            <li className="nav-item accessible-megamenu-top-nav-item">
              <a className="en" href="/login">
                Sign In/Register
              </a>
            </li>
          </ul>
        </nav>
        {/* start: Breadcrumb */}
        <div id="breadcrumbs-widget" className="container" />
        {/* end: Breadcrumb */}
      </header>
      <div id="main-container">
        {/* start: banner */}
        <BannerCarousel />
        {/* end: banner */}
        {/* MAIN CONTENT SECTION */}
        <div className="container">
          <section id="topPicks" className="mainContent clearfix section-pd">
            <div className="row">
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <div className="page-header">
                  <h2 className="header-label">Top Picks</h2>
                </div>
              </div>
            </div>
            <div className="row latestArticles">
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <div className="row">
                  {(
                    [
                      ["col-md-1-5 col-sm-4 col-xs-12 col-12 visible-table ", "desktop"],
                      ["col-lg-4 col-md-4 col-sm-4 col-xs-12 col-12 visible-desktop", "desktop"],
                      ["col-md-1-5 col-sm-4 col-xs-12 col-12 hidden-desktop", "mobile"],
                    ] as const
                  ).map(([className, variant]) =>
                    TOP_PICKS.map((pick) => (
                      <div key={className + pick.href} className={className}>
                        <a className="thumbnail" href={pick.href}>
                          <div className="thumb-shadow">
                            <img
                              src={pick[variant].src}
                              width={pick[variant].w}
                              height={pick[variant].h}
                              loading="lazy"
                              alt={pick.title}
                            />
                            <Chevron className="gmoWZn" />
                          </div>
                        </a>
                      </div>
                    )),
                  )}
                </div>
              </div>
            </div>
          </section>
          <div className="leaderboard_banner banner_space">
            <div id="leaderboard-1" className="banner-container text-center" />
            <div className="adsdisclaimer">Advertisement</div>
          </div>
          <section id="latestActivity" className="mainContent clearfix section-pd">
            <div className="row latestArticles">
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <div className="page-header">
                  <h2 className="text-left header-label">Popular Events</h2>
                  <a className=" more" href="/activity">
                    See All Events
                  </a>
                </div>
                <ul
                  className="nav nav-pills col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12"
                  role="tablist"
                >
                  <li className="nav-item" role="presentation">
                    <a
                      id="upcoming-activity-tab"
                      className={tab === "upcoming" ? "active" : ""}
                      href="#upcoming-activity"
                      role="tab"
                      aria-controls="upcoming-activity"
                      aria-selected={tab === "upcoming"}
                      onClick={(event) => {
                        event.preventDefault();
                        setTab("upcoming");
                      }}
                    >
                      What's On
                    </a>
                  </li>
                  <li className="nav-item" role="presentation">
                    <a
                      id="latest-selling-tab"
                      className={tab === "latest" ? "active" : ""}
                      href="#latest-selling"
                      role="tab"
                      aria-controls="latest-selling"
                      aria-selected={tab === "latest"}
                      onClick={(event) => {
                        event.preventDefault();
                        setTab("latest");
                      }}
                    >
                      New Onsales
                    </a>
                  </li>
                </ul>
              </div>
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <div className="row tab-content">
                  <div
                    className={
                      "col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 tab-pane fade in" +
                      (tab === "upcoming" ? " active show" : "")
                    }
                    id="upcoming-activity"
                    role="tabpanel"
                    aria-labelledby="upcoming-activity-tab"
                  >
                    <EventCards cards={UPCOMING} />
                  </div>
                  <div
                    className={
                      "col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 tab-pane fade in" +
                      (tab === "latest" ? " active show" : "")
                    }
                    id="latest-selling"
                    role="tabpanel"
                    aria-labelledby="latest-selling-tab"
                  >
                    <EventCards cards={LATEST} />
                  </div>
                </div>
              </div>
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <a className="text-primary" href="/activity">
                  <div className="btn btn-more text-center">More Events</div>
                </a>
              </div>
            </div>
          </section>
          <section id="venueHome" className="mainContent clearfix section-pd">
            <div className="row latestArticles">
              <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12">
                <div className="page-header">
                  <h2 className="text-left header-label">Venues</h2>
                  <a className=" more" href="/venues" title="See All Venues">
                    See All Venues
                  </a>
                </div>
              </div>
              <div
                id="venuesList"
                className="col-lg-12 col-md-12 col-sm-12 col-xs-12 col-12 mgt-16"
              >
                <div className="row avatar">
                  {VENUES.map((venue) => (
                    <div key={venue.href} className="col-lg-2 col-md-3 col-sm-4 col-xs-6 col-6">
                      <div className="thumbnails avatar">
                        <a className="" href={venue.href} title={venue.title}>
                          <div className="thumb-shadow">
                            <img
                              className=""
                              src={venue.img.src}
                              width={venue.img.w}
                              height={venue.img.h}
                              loading="lazy"
                              alt={venue.title}
                              title={venue.title}
                              onError={imageFallback}
                            />
                            <Chevron className="gmoWZn" />
                          </div>
                          <div className="data">
                            <div className="multi_ellipsis">{venue.title}</div>
                          </div>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      {/* AD LIGHT SECTION */}
      <div className="banner_space bottom_slot mgt-32 mgb-16">
        <div id="bottom-banner-1" className="text-center banner-container " />
        <div className="adsdisclaimer">Advertisement</div>
      </div>
      {/* FOOTER */}
      <footer className="footer clearfix">
        <div className="container">
          <div className="row no-gutters">
            <div className="col-lg-3 col-md-3 col-sm-6 col-xs-12 col-12">
              <a className="logo" href="/">
                <img className="brand " src={LOGO} alt="Logo" />
              </a>
              <div className="community-group">
                Let's Connect
                <div className="community">
                  <a href="https://www.facebook.com/TicketmasterSG/" target="_blank" rel="noopener">
                    <img
                      title="Facebook"
                      src="/site-assets/images/logo/facebook.svg"
                      alt="Facebook"
                    />
                  </a>{" "}
                  <a href="https://x.com/TicketmasterSG/" target="_blank" rel="noopener">
                    <img title="X" src="/site-assets/images/logo/x.svg" alt="X" />
                  </a>{" "}
                  <a
                    href="https://www.instagram.com/TicketmasterSG/"
                    target="_blank"
                    rel="noopener"
                  >
                    <img
                      className="Instagram"
                      title="Instagram"
                      src="/site-assets/images/logo/instagram.svg"
                      alt="Instagram"
                    />
                  </a>
                </div>
              </div>
              <div className="community-group">
                <p>
                  By continuing past this page, you agree to our{" "}
                  <a href="/terms-of-use">
                    <strong>terms of use</strong>
                  </a>
                </p>
              </div>
            </div>
            <div className="col-lg-9 col-md-9 col-sm-6 col-xs-12 col-12">
              <div className="row">
                <div className="col-lg-3 col-md-3 col-sm-12 col-xs-12 col-12 collapseBox">
                  {footerToggle("categories", "Categories")}
                  <ul id="categories" className={footerList("categories")}>
                    {CATEGORIES.map((c) => (
                      <li key={c.id}>
                        <a className="en " href={c.href}>
                          {c.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-lg-3 col-md-3 col-sm-12 col-xs-12 col-12 collapseBox">
                  {footerToggle("customercare", "Customer Care")}
                  <ul id="customercare" className={footerList("customercare")}>
                    <li>
                      <a href={HELP_URL}>Help Center</a>
                    </li>
                    <li>
                      <a href="https://help.ticketmaster.sg/hc/en-us/requests/new?ticket_form_id=6418821778065">
                        Contact Us
                      </a>
                    </li>
                    <li>
                      <a href="/terms-of-use">Terms of Use</a>
                    </li>
                    <li>
                      <a href="/news">News</a>
                    </li>
                  </ul>
                </div>
                <div className="col-lg-3 col-md-3 col-sm-12 col-xs-12 col-12 collapseBox">
                  {footerToggle("business", "Be Part Of It")}
                  <ul id="business" className={footerList("business")}>
                    <li>
                      <a href="https://business.ticketmaster.sg/work-with-us/">Ticket Your Event</a>
                    </li>
                    <li>
                      <a href="https://blog.ticketmaster.sg/" target="_blank" rel="noopener">
                        Blog
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="col-lg-3 col-md-3 col-sm-12 col-xs-12 col-12 collapseBox">
                  {footerToggle("aboutus", "Corporate")}
                  <ul id="aboutus" className={footerList("aboutus")}>
                    <li>
                      <a href="https://business.ticketmaster.sg" target="_blank" rel="noopener">
                        Who We Are
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://livenation.wd503.myworkdayjobs.com/en/TMExternalSite"
                        target="_blank"
                        rel="noopener"
                      >
                        Careers
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://business.ticketmaster.sg/why-ticketmaster/our-story/"
                        target="_blank"
                        rel="noopener"
                      >
                        Across The Globe
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="copyright row no-gutters">
            <div className="sitemap col-lg-6 col-md-6 col-sm-12 col-xs-12 col-12">
              <a href="/purchase">Purchase Policy</a> |{" "}
              <a href="https://privacy.ticketmaster.sg/privacy-policy">Privacy Policy</a> |{" "}
              <a href="https://privacy.ticketmaster.sg/cookie-policy">Cookies</a> |{" "}
              <a href="#" onClick={(event) => event.preventDefault()}>
                Cookie Settings
              </a>
            </div>
            <div className="copyrightLabel col-lg-6 col-md-6 col-sm-12 col-xs-12 col-12">
              © 1999-2026 Ticketmaster. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
