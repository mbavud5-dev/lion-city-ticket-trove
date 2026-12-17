import { useEffect, useRef, useState, type ReactNode } from "react";

import { useRouter } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useSiteAuth } from "@/hooks/use-site-auth";
import { COUNTRIES, EVENTS } from "@/lib/site-data";
import { byteLength, highlightParts } from "@/lib/site-utils";
import {
  A,
  BUBBLE,
  CHEVRON,
  Chevron,
  HELP_URL,
  LOGO,
  NAV_CATEGORIES as CATEGORIES,
} from "@/components/site/common";

const ICON_USER = (
  <svg aria-hidden="true" focusable="false" width="24px" height="24px" viewBox="0 0 24 24">
    <path
      d="M12 2a10 10 0 1010 10A10 10 0 0012 2zm0 18.7a8.7 8.7 0 01-5.62-2.06l.07-.09c1.19-1.48 2.9-2.12 5.55-2.12s4.38.63 5.58 2.09l.07.09A8.66 8.66 0 0112 20.7zm6.51-2.95l-.05-.06C17 16 14.87 15.16 12 15.16S7 16 5.53 17.69v.06a8.71 8.71 0 1113 0z M12 6a4 4 0 104 4 4 4 0 00-4-4zm0 6.7a2.7 2.7 0 112.7-2.7 2.7 2.7 0 01-2.7 2.7z"
      fill="#FFFFFF"
    />
  </svg>
);

export function SiteLayout({ children }: { children: ReactNode }) {
  const [locOpen, setLocOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [navCatOpen, setNavCatOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchFocus, setSearchFocus] = useState(false);
  const [search, setSearch] = useState("");
  const [footerOpen, setFooterOpen] = useState<string | null>(null);
  const [acctOpen, setAcctOpen] = useState(false);
  const auth = useSiteAuth();
  const router = useRouter();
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
    setSearchFocus(false);
    router.history.push(keyword ? `/activity/${encodeURIComponent(keyword)}` : "/activity");
  };

  const signOut = async () => {
    setAcctOpen(false);
    closeOverlays();
    await supabase.auth.signOut();
    router.history.push("/");
  };

  const query = search.trim();
  const tooShort = byteLength(query) < 2;
  const suggestions = tooShort
    ? []
    : EVENTS.filter((event) => event.title.toLowerCase().includes(query.toLowerCase())).slice(0, 8);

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
                <A href={HELP_URL}>Help</A>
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
                              <A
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
                              </A>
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
                            <A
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
                            </A>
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
              <A id="logoLink" href="/">
                <img className="navbar-brand " src={LOGO} alt="Logo" />
                <span className="alttext">Home page</span>
              </A>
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
                  <A className="en " href="/activity">
                    Events
                  </A>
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
                          <A className="en " href={c.href}>
                            {c.label}
                          </A>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
                <li id="Venues" className="nav-item accessible-megamenu-top-nav-item">
                  <A className="en " href="/venues">
                    Venues
                  </A>
                </li>
                <li id="Help" className="nav-item accessible-megamenu-top-nav-item">
                  <A className="en " href={HELP_URL}>
                    Help
                  </A>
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
                          <A className="en" href="/categories">
                            <strong>Categories</strong>
                            <Chevron className="eQMPXe lh3nx1-6 elqISe" />
                          </A>
                        </li>
                        <li id="megaVenues" className="nav-item accessible-megamenu-top-nav-item">
                          <A className="en " href="/venues">
                            Venues
                          </A>
                        </li>
                        <li id="megaHelp" className="nav-item accessible-megamenu-top-nav-item">
                          <A className="en " href={HELP_URL}>
                            Help
                          </A>
                        </li>
                      </ul>
                    </div>
                    <div className="megaList">
                      <ul className="whiteBox">
                        {CATEGORIES.map((c) => (
                          <li key={c.id} className="nav-item accessible-megamenu-top-nav-item">
                            <A className="en" href={c.href}>
                              {c.label}
                            </A>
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
                      style={{ display: searchFocus && query ? "block" : "none" }}
                    >
                      <h4 className="searchTitle">
                        {tooShort
                          ? "Type at least 2 characters"
                          : suggestions.length
                            ? "Search suggestions"
                            : "No results found"}
                      </h4>
                      <ul id="searchResult" className="whiteBox" role="listbox">
                        {suggestions.map((event) => (
                          <li key={event.slug}>
                            <A
                              href={`/activity/detail/${event.slug}`}
                              onClick={() => setSearchFocus(false)}
                            >
                              {highlightParts(event.title, query).map((part, i) =>
                                part.match ? <b key={i}>{part.text}</b> : part.text,
                              )}
                              <Chevron />
                            </A>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              </ul>
              <ul className="nav-info">
                <li
                  className="account-login text-center dropdown"
                  onMouseEnter={() => setAcctOpen(true)}
                  onMouseLeave={() => setAcctOpen(false)}
                >
                  {auth.user ? (
                    <a
                      href="#account"
                      aria-haspopup="true"
                      aria-expanded={acctOpen}
                      onClick={(event) => {
                        event.preventDefault();
                        setAcctOpen(!acctOpen);
                      }}
                    >
                      {ICON_USER}
                      <span>{auth.firstName || "My account"}</span>
                    </a>
                  ) : (
                    <A href="/login">
                      {ICON_USER}
                      <span>Sign In/Register</span>
                    </A>
                  )}
                  {auth.user ? (
                    <div id="accountFunc" style={{ display: acctOpen ? "block" : "none" }}>
                      <div>{auth.name}</div>
                      <hr />
                      <A href="/account/orders" onClick={() => setAcctOpen(false)}>
                        My Orders
                      </A>
                      {auth.isAdmin ? (
                        <A href="/admin/orders" onClick={() => setAcctOpen(false)}>
                          Admin
                        </A>
                      ) : null}
                      <a
                        href="#sign-out"
                        role="button"
                        onClick={(event) => {
                          event.preventDefault();
                          void signOut();
                        }}
                      >
                        Sign Out
                      </a>
                    </div>
                  ) : null}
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
              <A className="en" href="/activity">
                Events
              </A>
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
                    <A className="en " href={c.href}>
                      {c.label}
                    </A>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item accessible-megamenu-top-nav-item">
              <A className="en " href="/venues">
                Venues
              </A>
            </li>
            <li className="nav-item accessible-megamenu-top-nav-item">
              <A className="en " href={HELP_URL}>
                Help
              </A>
            </li>
          </ul>
          <ul className="nav navbar-nav bottom-nav">
            {auth.user ? (
              <li className="nav-item accessible-megamenu-top-nav-item">
                <A className="en" href="/account/orders">
                  My Orders
                </A>
              </li>
            ) : null}
            {auth.isAdmin ? (
              <li className="nav-item accessible-megamenu-top-nav-item">
                <A className="en" href="/admin/orders">
                  Admin
                </A>
              </li>
            ) : null}
            <li className="nav-item accessible-megamenu-top-nav-item">
              {auth.user ? (
                <a
                  className="en"
                  href="#sign-out"
                  role="button"
                  onClick={(event) => {
                    event.preventDefault();
                    void signOut();
                  }}
                >
                  Sign Out
                </a>
              ) : (
                <A className="en" href="/login">
                  Sign In/Register
                </A>
              )}
            </li>
          </ul>
        </nav>
        {/* start: Breadcrumb */}
        <div id="breadcrumbs-widget" className="container" />
        {/* end: Breadcrumb */}
      </header>
      <div id="main-container">{children}</div>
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
              <A className="logo" href="/">
                <img className="brand " src={LOGO} alt="Logo" />
              </A>
              <div className="community-group">
                Let's Connect
                <div className="community">
                  <A href="https://www.facebook.com/TicketmasterSG/" target="_blank" rel="noopener">
                    <img
                      title="Facebook"
                      src="/site-assets/images/logo/facebook.svg"
                      alt="Facebook"
                    />
                  </A>{" "}
                  <A href="https://x.com/TicketmasterSG/" target="_blank" rel="noopener">
                    <img title="X" src="/site-assets/images/logo/x.svg" alt="X" />
                  </A>{" "}
                  <A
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
                  </A>
                </div>
              </div>
              <div className="community-group">
                <p>
                  By continuing past this page, you agree to our{" "}
                  <A href="/terms-of-use">
                    <strong>terms of use</strong>
                  </A>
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
                        <A className="en " href={c.href}>
                          {c.label}
                        </A>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-lg-3 col-md-3 col-sm-12 col-xs-12 col-12 collapseBox">
                  {footerToggle("customercare", "Customer Care")}
                  <ul id="customercare" className={footerList("customercare")}>
                    <li>
                      <A href={HELP_URL}>Help Center</A>
                    </li>
                    <li>
                      <A href="https://help.ticketmaster.sg/hc/en-us/requests/new?ticket_form_id=6418821778065">
                        Contact Us
                      </A>
                    </li>
                    <li>
                      <A href="/terms-of-use">Terms of Use</A>
                    </li>
                    <li>
                      <A href="/news">News</A>
                    </li>
                  </ul>
                </div>
                <div className="col-lg-3 col-md-3 col-sm-12 col-xs-12 col-12 collapseBox">
                  {footerToggle("business", "Be Part Of It")}
                  <ul id="business" className={footerList("business")}>
                    <li>
                      <A href="https://business.ticketmaster.sg/work-with-us/">Ticket Your Event</A>
                    </li>
                    <li>
                      <A href="https://blog.ticketmaster.sg/" target="_blank" rel="noopener">
                        Blog
                      </A>
                    </li>
                  </ul>
                </div>
                <div className="col-lg-3 col-md-3 col-sm-12 col-xs-12 col-12 collapseBox">
                  {footerToggle("aboutus", "Corporate")}
                  <ul id="aboutus" className={footerList("aboutus")}>
                    <li>
                      <A href="https://business.ticketmaster.sg" target="_blank" rel="noopener">
                        Who We Are
                      </A>
                    </li>
                    <li>
                      <A
                        href="https://livenation.wd503.myworkdayjobs.com/en/TMExternalSite"
                        target="_blank"
                        rel="noopener"
                      >
                        Careers
                      </A>
                    </li>
                    <li>
                      <A
                        href="https://business.ticketmaster.sg/why-ticketmaster/our-story/"
                        target="_blank"
                        rel="noopener"
                      >
                        Across The Globe
                      </A>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="copyright row no-gutters">
            <div className="sitemap col-lg-6 col-md-6 col-sm-12 col-xs-12 col-12">
              <A href="/purchase">Purchase Policy</A> |{" "}
              <A href="https://privacy.ticketmaster.sg/privacy-policy">Privacy Policy</A> |{" "}
              <A href="https://privacy.ticketmaster.sg/cookie-policy">Cookies</A> |{" "}
              <A href="#" onClick={(event) => event.preventDefault()}>
                Cookie Settings
              </A>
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
