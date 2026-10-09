import fs from "node:fs";

const svgAodLogo = `<svg width="66" height="24" viewBox="0 0 66 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.4993 0.202816L20.2819 22.0394L21.8654 23.831H14.0154L15.5652 22.0394L13.2742 15.6169H5.22209L3.63862 20.2141L7.91737 23.831H0L3.3354 20.2479L8.96179 3.5831V0.169014H12.4993V0.202816ZM13.1732 15.3465L9.13024 3.95493L5.28948 15.3465H13.1732Z" fill="#fff"></path><path d="M20.5949 12C20.5949 5.37465 26.0191 0 32.5889 0C39.1586 0 44.5828 5.37465 44.5828 12C44.5828 18.6254 39.1586 24 32.5889 24C26.0191 24 20.5949 18.6254 20.5949 12ZM23.5597 7.90986C23.5597 14.4338 29.8936 22.5127 36.1601 22.5127C38.9228 22.5127 41.618 20.4507 41.618 16.0901C41.618 9.5662 35.2841 1.48732 29.0176 1.48732C26.255 1.48732 23.5597 3.5493 23.5597 7.90986Z" fill="#fff"></path><path d="M45.6507 23.831L47.47 21.769V2.23099L45.6507 0.169014H53.905C60.879 0.236621 66 5.30704 66 12.0338C66 18.8958 60.4747 23.831 53.8713 23.831H45.6507ZM51.8498 23.5606H53.7365C58.9249 23.5606 61.1148 18.1183 61.1148 12.0338C61.1148 5.67887 59.0597 0.439437 53.7702 0.439437H51.8498V23.5606Z" fill="#fff"></path></svg>`;

const svgArrow = `<svg class="button_arrow__e89hI" fill="none" height="10" viewBox="0 0 9 10" width="9" xmlns="http://www.w3.org/2000/svg"><path d="m4 1 4 4m0 0-4 4m4-4h-8" stroke="currentColor" stroke-linejoin="round"></path></svg>`;

const coursesData = [
  {
    id: "01",
    slug: "documentary-foundations",
    num: "Course 01",
    title: "Documentary Foundations",
    logoSvg: "assets/images/courses/logo-01-documentary-foundations.svg",
    logoWidth: 281,
    logoHeight: 37,
    isNew: false,
    overview: "A step-by-step guide to finishing a film. From finding a story to getting into film festivals.",
    included: [
      "60+ Videos",
      "Monthly Industry Calls",
      "Savings On Gear & Software",
      "Exclusive Facebook Group",
      "Access to private job postings"
    ],
    price: "$529",
    image: "assets/images/courses/course-01-documentary-foundations.jpg"
  },
  {
    id: "02",
    slug: "advanced-documentary",
    num: "Course 02",
    title: "Advanced Documentary",
    logoSvg: "assets/images/courses/logo-02-advanced-documentary.svg",
    logoWidth: 253,
    logoHeight: 37,
    isNew: false,
    overview: "Get insider access to making acclaimed films and mastering filmmaking.",
    included: [
      "60+ Videos",
      "Monthly Industry Calls",
      "Savings On Gear & Software",
      "Exclusive Facebook Group",
      "Bi-Weekly Feedback Calls",
      "Access to private job postings"
    ],
    price: "$779",
    image: "assets/images/courses/course-02-advanced-documentary.jpg"
  },
  {
    id: "03",
    slug: "create-and-earn",
    num: "Course 03",
    title: "Create & Earn",
    logoSvg: "assets/images/courses/logo-03-create-and-earn.svg",
    logoWidth: 225,
    logoHeight: 37,
    isNew: false,
    overview: "The complete guide to building a profitable and thriving film career.",
    included: [
      "60+ Videos",
      "Monthly Industry Calls",
      "Savings On Gear & Software",
      "Exclusive Facebook Group",
      "Access to private job postings"
    ],
    price: "$679",
    image: "assets/images/courses/course-03-create-and-earn.jpg"
  },
  {
    id: "04",
    slug: "perfect-cut",
    num: "Course 04",
    title: "The Perfect Cut",
    logoSvg: "assets/images/courses/logo-04-the-perfect-cut.svg",
    logoWidth: 198,
    logoHeight: 37,
    isNew: false,
    overview: "An expert’s guide to fast, flawless, and captivating editing.",
    included: [
      "50+ Videos",
      "Monthly Industry Calls",
      "Savings On Gear & Software",
      "Exclusive Facebook Group",
      "Access to private job postings"
    ],
    price: "$679",
    image: "assets/images/courses/course-04-the-perfect-cut.jpg"
  },
  {
    id: "05",
    slug: "the-cinematic-eye",
    num: "Course 05",
    title: "The Cinematic Eye",
    logoSvg: "assets/images/courses/logo-05-the-cinematic-eye.svg",
    logoWidth: 370,
    logoHeight: 37,
    isNew: false,
    overview: "The complete guide to crafting stunning visuals and impactful stories.",
    included: [
      "80 Videos",
      "Monthly Industry Calls",
      "Savings On Gear & Software",
      "Exclusive Facebook Group",
      "Access to private job postings"
    ],
    price: "$779",
    image: "assets/images/courses/course-05-the-cinematic-eye.jpg"
  },
  {
    id: "06",
    slug: "cinepath-pro",
    num: "Course 06",
    title: "CinePath Pro",
    logoSvg: "assets/images/courses/logo-06-cinepath-pro.svg",
    logoWidth: 393,
    logoHeight: 80,
    isNew: true,
    overview: "Your guide to becoming a top-tier, in-demand DP/ Cinematographer.",
    included: [
      "55+ Videos",
      "Monthly Industry Calls",
      "8 Feedback Sessions with Nik Poleki",
      "Savings On Gear & Software",
      "Cash Prize Contests",
      "Exclusive Facebook Group",
      "Access to private job postings"
    ],
    price: "$779",
    image: "assets/images/courses/course-06-cinepath-pro.jpg"
  },
  {
    id: "07",
    slug: "producing-foundations",
    num: "Course 07",
    title: "Producing Foundations",
    logoSvg: "assets/images/courses/logo-07-producing-foundations.svg",
    logoWidth: 372,
    logoHeight: 55,
    isNew: true,
    overview: "The complete guide to start, fund, manage, and deliver commercial, documentaries and short film projects.",
    included: [
      "45+ Videos",
      "Monthly Industry Calls",
      "3 Two-Hour Workshops",
      "Savings On Gear & Software",
      "Cash Prize Contests",
      "Exclusive Facebook Group",
      "Access to private job postings"
    ],
    price: "$679",
    image: "assets/images/courses/course-07-producing-foundations.jpg"
  }
];

function buildEditorialCourses() {
  return coursesData.map(c => `
    <article class="editorial_course__b3oo8" data-od-id="course-editorial-${c.slug}">
      <div class="editorial_inner__S92BH">
        <div class="editorial_tag__qdZtK text_monoS__oNkh6">
          <span>${c.num}</span>
          ${c.isNew ? `<span class="editorial_pill__cOwrN">NEW</span>` : ""}
        </div>
        <div class="editorial_heading__EAdXn">
          <h2 class="global_hidden__bfff0">${c.title}</h2>
          <picture class="editorial_logo__IdPrA">
            <img src="${c.logoSvg}" width="${c.logoWidth}" height="${c.logoHeight}" alt="${c.title}" loading="lazy">
          </picture>
        </div>
        <div class="editorial_overview__Wrbuh">
          <div class="text_monoS__oNkh6">Overview</div>
          <p class="text_P__cHz05">${c.overview}</p>
        </div>
        <div class="editorial_includedWrap__ywRpq">
          <div class="text_monoS__oNkh6">What's Included</div>
          <ul class="editorial_included__p7Urg text_monoS__oNkh6">
            ${c.included.map(item => `<li>${item}</li>`).join("\n            ")}
          </ul>
        </div>
        <div class="editorial_lower__rkAOg">
          <div class="editorial_cost__zKzKn text_P__cHz05">
            <div>${c.price}</div>
          </div>
          <div class="editorial_buttons__oLQac">
            <a class="button_wrap__9UfgY button_orange__poVp_" href="#join" data-od-id="btn-join-${c.slug}">
              <span class="text_monoS__oNkh6">JOIN NOW</span>
              ${svgArrow}
            </a>
            <a class="button_wrap__9UfgY button_border__YrsJu" href="#${c.slug}" data-od-id="btn-explore-${c.slug}">
              <span class="text_monoS__oNkh6">Explore</span>
              ${svgArrow}
            </a>
          </div>
        </div>
      </div>
      <div class="editorial_imageWrap__8kX_a">
        ${c.isNew ? `
        <div class="ticker_track__wrap marquee_marquee__wrap" style="background:#ffa200;color:#000;padding:8px 0;font-family:'Founders Grotesk Mono',monospace;font-size:11px;letter-spacing:0.1em;font-weight:700;">
          <div class="ticker_track">
            ${Array(8).fill("<span>NEW COURSE &bull;&nbsp;</span>").join("")}
          </div>
          <div class="ticker_track">
            ${Array(8).fill("<span>NEW COURSE &bull;&nbsp;</span>").join("")}
          </div>
        </div>` : ""}
        <div class="editorial_image__44AAZ">
          <img src="${c.image}" alt="${c.title} Poster" loading="lazy" width="1320" height="1840">
        </div>
      </div>
    </article>
  `).join("\n");
}

function buildGridCourses() {
  return coursesData.map(c => `
    <article class="grid_course__1_aY7" data-od-id="course-grid-${c.slug}">
      <div class="grid_innerWrap__h9Hav">
        <div class="grid_upper__tbnwb">
          <div class="grid_tag__WvzNc text_monoS__oNkh6">
            <span>${c.num}</span>
            ${c.isNew ? `<span class="grid_isNew__FI8He">NEW</span>` : ""}
          </div>
          <div class="grid_logo__epDvt">
            <h2 class="global_hidden__bfff0">${c.title}</h2>
            <img src="${c.logoSvg}" width="${c.logoWidth}" height="${c.logoHeight}" alt="${c.title}" loading="lazy">
          </div>
          <div class="grid_includedWrap__PB_Xu">
            <ul class="grid_included__LzMRo text_monoS__oNkh6">
              ${c.included.slice(0, 4).map(item => `<li class="grid_item___GUG9">${item}</li>`).join("\n              ")}
            </ul>
          </div>
        </div>
        <div class="grid_imageWrap__cRJQL">
          <div class="grid_image__uM8UN">
            <img src="${c.image}" alt="${c.title} Poster" loading="lazy" width="1320" height="1840">
          </div>
        </div>
        <div class="grid_lower__sAf5c">
          <div class="grid_cost__psbx1 text_P__cHz05">${c.price}</div>
          <div class="grid_buttons__HLW3s">
            <a class="button_wrap__9UfgY button_orange__poVp_" href="#join" data-od-id="btn-grid-join-${c.slug}">
              <span class="text_monoS__oNkh6">JOIN NOW</span>
              ${svgArrow}
            </a>
            <a class="button_wrap__9UfgY button_border__YrsJu" href="#${c.slug}" data-od-id="btn-grid-explore-${c.slug}">
              <span class="text_monoS__oNkh6">Explore</span>
              ${svgArrow}
            </a>
          </div>
        </div>
      </div>
    </article>
  `).join("\n");
}

const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Courses | The Art of Documentary</title>
  <meta name="description" content="The most comprehensive online filmmaking academy. Master documentary storytelling, cinematography, and career growth.">
  <link rel="icon" href="assets/images/theartofdocumentary.com/favicon-d8b58fb9cf.ico">
  <link rel="stylesheet" href="assets/fonts/fonts.css">
  <link rel="stylesheet" href="assets/main.css">
  <style>
    :root {
      --bg: oklch(0.12 0 0);
      --surface: oklch(0.16 0 0);
      --fg: oklch(1 0 0);
      --muted: oklch(0.7 0 0);
      --border: oklch(0.28 0 0);
      --accent: oklch(0.78 0.16 70); /* #ffa200 */
    }
    body {
      background-color: #121212;
      color: #ffffff;
      font-family: "Founders Grotesk", sans-serif;
      margin: 0;
      padding: 0;
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }
    .text_mono__fUGxY, .text_monoS__oNkh6 {
      font-family: "Founders Grotesk Mono", monospace;
    }
    .global_hidden__bfff0 {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      border: 0;
    }
    .global_padding__wOgxT {
      padding-left: clamp(20px, 4vw, 60px);
      padding-right: clamp(20px, 4vw, 60px);
    }
    
    /* Top Bar */
    .top_banner {
      background: #ffa200;
      color: #000;
      font-family: "Founders Grotesk Mono", monospace;
      font-size: 12px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      padding: 10px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      position: relative;
      z-index: 50;
    }
    .top_banner a {
      color: #000;
      font-weight: 700;
      text-decoration: underline;
      margin-left: 8px;
    }
    .top_banner .close_btn {
      background: transparent;
      border: none;
      color: #000;
      cursor: pointer;
      font-weight: 700;
      font-size: 14px;
      padding: 4px;
      line-height: 1;
    }

    /* Navigation */
    #nav {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 72px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      z-index: 100;
      background: rgba(18, 18, 18, 0.85);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      transition: background 0.3s ease;
    }
    .nav_btn {
      background: transparent;
      border: none;
      color: #fff;
      font-family: "Founders Grotesk", sans-serif;
      font-size: 15px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      transition: opacity 0.2s ease;
    }
    .nav_btn:hover {
      opacity: 0.8;
    }
    .nav_cta {
      background: #ffa200;
      color: #000 !important;
      font-family: "Founders Grotesk Mono", monospace;
      font-size: 13px;
      font-weight: 600;
      padding: 9px 18px;
      text-decoration: none;
      border-radius: 2px;
      letter-spacing: 0.05em;
      transition: transform 0.2s ease, filter 0.2s ease;
    }
    .nav_cta:hover {
      transform: translateY(-1px);
      filter: brightness(1.05);
    }
    
    /* Header Section */
    .courses_header__nn113 {
      padding-top: 140px;
      padding-bottom: 60px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .courses_headerGrid__X_7gx {
      display: grid;
      grid-template-columns: 1fr auto;
      grid-template-rows: auto auto auto;
      gap: 16px 24px;
      align-items: center;
    }
    @media (max-width: 768px) {
      .courses_headerGrid__X_7gx {
        grid-template-columns: 1fr;
      }
    }
    .courses_tag__nwY7p {
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #888;
      margin: 0;
    }
    .courses_heading__O_rGM {
      font-size: clamp(38px, 6vw, 76px);
      font-weight: 400;
      letter-spacing: -0.02em;
      line-height: 1;
      margin: 0;
    }
    .courses_toggle__LE9rq {
      display: inline-flex;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 2px;
      overflow: hidden;
    }
    .courses_toggle__LE9rq button {
      background: transparent;
      border: none;
      color: #888;
      font-family: "Founders Grotesk Mono", monospace;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      padding: 10px 18px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.2s ease;
    }
    .courses_toggle__LE9rq button.active {
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
    }
    .courses_subheading__bA37X {
      grid-column: 1 / -1;
      font-size: clamp(18px, 2.2vw, 26px);
      color: #aaa;
      margin-top: 12px;
      font-weight: 300;
      max-width: 800px;
    }

    /* Editorial View Layout */
    .editorial_editorial__n1sRa {
      display: flex;
      flex-direction: column;
    }
    .editorial_course__b3oo8 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      min-height: 600px;
    }
    @media (max-width: 900px) {
      .editorial_course__b3oo8 {
        grid-template-columns: 1fr;
      }
    }
    .editorial_inner__S92BH {
      padding: clamp(32px, 5vw, 64px);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-right: 1px solid rgba(255, 255, 255, 0.1);
    }
    @media (max-width: 900px) {
      .editorial_inner__S92BH {
        border-right: none;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }
    }
    .editorial_tag__qdZtK {
      font-size: 13px;
      color: #888;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 24px;
    }
    .editorial_pill__cOwrN {
      background: #ffa200;
      color: #000;
      font-weight: 700;
      font-size: 10px;
      padding: 2px 6px;
      border-radius: 2px;
    }
    .editorial_heading__EAdXn {
      margin-bottom: 32px;
    }
    .editorial_heading__EAdXn img {
      max-width: 100%;
      height: auto;
      filter: invert(1) brightness(2);
    }
    .editorial_overview__Wrbuh {
      margin-bottom: 32px;
    }
    .editorial_overview__Wrbuh .text_monoS__oNkh6 {
      font-size: 12px;
      color: #888;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 8px;
    }
    .editorial_overview__Wrbuh p {
      font-size: clamp(16px, 1.6vw, 20px);
      line-height: 1.45;
      color: #ddd;
      margin: 0;
    }
    .editorial_includedWrap__ywRpq {
      margin-bottom: 40px;
    }
    .editorial_includedWrap__ywRpq .text_monoS__oNkh6 {
      font-size: 12px;
      color: #888;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 12px;
    }
    .editorial_included__p7Urg {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #ccc;
    }
    .editorial_included__p7Urg li {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .editorial_included__p7Urg li::before {
      content: "—";
      color: #888;
    }
    .editorial_lower__rkAOg {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 24px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .editorial_cost__zKzKn {
      font-size: 32px;
      font-weight: 700;
      color: #fff;
    }
    .editorial_buttons__oLQac {
      display: inline-flex;
      gap: 12px;
    }
    .button_wrap__9UfgY {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      font-family: "Founders Grotesk Mono", monospace;
      font-size: 13px;
      letter-spacing: 0.06em;
      text-decoration: none;
      text-transform: uppercase;
      border-radius: 2px;
      transition: all 0.2s ease;
      cursor: pointer;
    }
    .button_orange__poVp_ {
      background: #ffa200;
      color: #000 !important;
      border: 1px solid #ffa200;
    }
    .button_orange__poVp_:hover {
      background: #ffb124;
      transform: translateY(-2px);
    }
    .button_border__YrsJu {
      background: transparent;
      color: #fff !important;
      border: 1px solid rgba(255, 255, 255, 0.3);
    }
    .button_border__YrsJu:hover {
      border-color: #fff;
      background: rgba(255, 255, 255, 0.05);
    }
    .editorial_imageWrap__8kX_a {
      position: relative;
      overflow: hidden;
      background: #0a0a0a;
      display: flex;
      flex-direction: column;
    }
    .editorial_image__44AAZ {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: clamp(24px, 4vw, 48px);
    }
    .editorial_image__44AAZ img {
      max-height: 80vh;
      width: auto;
      max-width: 100%;
      border-radius: 4px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.8);
    }

    /* Grid View Layout */
    .grid_grid__4swZ5 {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 1px;
      background: rgba(255, 255, 255, 0.1);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .grid_course__1_aY7 {
      background: #121212;
      padding: 32px 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 520px;
    }
    .grid_tag__WvzNc {
      font-size: 12px;
      color: #888;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .grid_isNew__FI8He {
      background: #ffa200;
      color: #000;
      font-size: 9px;
      font-weight: 700;
      padding: 2px 5px;
      border-radius: 2px;
    }
    .grid_logo__epDvt {
      margin-bottom: 24px;
      height: 48px;
      display: flex;
      align-items: center;
    }
    .grid_logo__epDvt img {
      max-height: 40px;
      max-width: 100%;
      filter: invert(1) brightness(2);
    }
    .grid_imageWrap__cRJQL {
      margin: 20px 0;
      overflow: hidden;
      border-radius: 4px;
    }
    .grid_image__uM8UN img {
      width: 100%;
      height: auto;
      display: block;
      border-radius: 4px;
    }
    .grid_included__LzMRo {
      list-style: none;
      padding: 0;
      margin: 16px 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 11px;
      color: #aaa;
      text-transform: uppercase;
    }
    .grid_lower__sAf5c {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }
    .grid_cost__psbx1 {
      font-size: 24px;
      font-weight: 700;
    }
    .grid_buttons__HLW3s {
      display: inline-flex;
      gap: 8px;
    }
    .grid_buttons__HLW3s .button_wrap__9UfgY {
      padding: 8px 12px;
      font-size: 11px;
    }

    /* Footer */
    .footer_footer__3kcQj {
      padding-top: 100px;
      padding-bottom: 60px;
      background: #0c0c0c;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
    .footer_grid__mGC_Z {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 48px;
      margin-bottom: 80px;
    }
    @media (max-width: 900px) {
      .footer_grid__mGC_Z {
        grid-template-columns: 1fr 1fr;
      }
    }
    @media (max-width: 600px) {
      .footer_grid__mGC_Z {
        grid-template-columns: 1fr;
      }
    }
    .footer_title {
      font-size: 28px;
      font-weight: 400;
      margin-bottom: 20px;
      line-height: 1.2;
    }
    .footer_email_form {
      display: flex;
      max-width: 400px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.3);
      padding-bottom: 8px;
    }
    .footer_input {
      flex: 1;
      background: transparent;
      border: none;
      color: #fff;
      font-family: "Founders Grotesk", sans-serif;
      font-size: 15px;
      outline: none;
    }
    .footer_input::placeholder {
      color: #666;
    }
    .footer_submit {
      background: transparent;
      border: none;
      color: #fff;
      cursor: pointer;
      padding: 4px 8px;
      transition: transform 0.2s;
    }
    .footer_submit:hover {
      transform: translateX(4px);
    }
    .footer_col h3 {
      font-family: "Founders Grotesk Mono", monospace;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #888;
      margin-bottom: 20px;
      font-weight: 400;
    }
    .footer_col ul {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .footer_col a {
      color: #ccc;
      text-decoration: none;
      font-size: 15px;
      transition: color 0.2s ease;
    }
    .footer_col a:hover {
      color: #ffa200;
    }
    .footer_bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 32px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      font-family: "Founders Grotesk Mono", monospace;
      font-size: 12px;
      color: #666;
    }
  </style>
</head>
<body data-od-id="courses-page-body">

  <!-- Promo Top Announcement Bar -->
  <aside class="top_banner" id="promo-banner" data-od-id="promo-banner">
    <div>
      <span>Get 20% off when doors open.</span>
      <a href="#email-signup" onclick="document.getElementById('email-input').focus()">Join VIP Waitlist &rarr;</a>
    </div>
    <button class="close_btn" onclick="document.getElementById('promo-banner').style.display='none'" aria-label="Dismiss banner">&times;</button>
  </aside>

  <!-- Navigation Header -->
  <nav id="nav" class="global_padding__wOgxT" data-od-id="main-nav">
    <button class="nav_btn" id="menu-btn" data-od-id="menu-btn" aria-label="Toggle navigation menu" onclick="toggleMenu()">
      <span style="font-family:'Founders Grotesk Mono',monospace;font-size:12px;letter-spacing:0.08em;">MENU</span>
    </button>
    <a href="/" class="nav_logo" data-od-id="nav-logo" aria-label="The Art of Documentary Home">
      ${svgAodLogo}
    </a>
    <a href="#join" class="nav_cta" data-od-id="nav-join-btn">
      JOIN NOW
    </a>
  </nav>

  <!-- Fullscreen Navigation Drawer -->
  <div class="menu_drawer global_padding__wOgxT" id="menu-drawer" data-od-id="menu-drawer">
    <div style="height:72px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(255,255,255,0.08);">
      <button class="nav_btn" onclick="toggleMenu()" style="font-family:'Founders Grotesk Mono',monospace;font-size:12px;">
        &times; CLOSE
      </button>
      <div>${svgAodLogo}</div>
      <a href="#join" class="nav_cta" onclick="toggleMenu()">JOIN NOW</a>
    </div>
    <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;padding:60px 0;gap:40px;overflow-y:auto;">
      <div>
        <div class="text_monoS__oNkh6" style="color:#888;margin-bottom:20px;letter-spacing:0.1em;">PAGES</div>
        <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:18px;font-size:28px;">
          <li><a href="/" style="color:#fff;text-decoration:none;">Home</a></li>
          <li><a href="/courses" style="color:#ffa200;text-decoration:none;">Courses</a></li>
          <li><a href="/certification" style="color:#fff;text-decoration:none;">Certification</a></li>
          <li><a href="/funding" style="color:#fff;text-decoration:none;">Funding</a></li>
          <li><a href="/competition" style="color:#fff;text-decoration:none;">Competition</a></li>
          <li><a href="/enterprise" style="color:#fff;text-decoration:none;">Enterprise</a></li>
          <li><a href="/about" style="color:#fff;text-decoration:none;">About</a></li>
          <li><a href="/faq" style="color:#fff;text-decoration:none;">FAQ</a></li>
          <li><a href="/contact" style="color:#fff;text-decoration:none;">Contact</a></li>
        </ul>
      </div>
      <div>
        <div class="text_monoS__oNkh6" style="color:#888;margin-bottom:20px;letter-spacing:0.1em;">ALL COURSES</div>
        <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:14px;font-size:18px;">
          ${coursesData.map(c => `<li><a href="#${c.slug}" onclick="toggleMenu()" style="color:#ccc;text-decoration:none;">${c.num} — ${c.title}</a></li>`).join("\n          ")}
        </ul>
        <div style="margin-top:40px;">
          <div class="text_monoS__oNkh6" style="color:#888;margin-bottom:12px;letter-spacing:0.1em;">SOCIALS</div>
          <div style="display:flex;gap:20px;font-size:14px;">
            <a href="https://youtube.com" target="_blank" rel="noopener" style="color:#fff;text-decoration:none;">YouTube &nearr;</a>
            <a href="https://instagram.com" target="_blank" rel="noopener" style="color:#fff;text-decoration:none;">Instagram &nearr;</a>
          </div>
        </div>
      </div>
    </div>
  </div>

  <main data-od-id="courses-main">
    <!-- Header / Hero Section with Editorial vs Grid View Switcher -->
    <header class="courses_header__nn113 global_padding__wOgxT" data-od-id="courses-header">
      <div class="courses_headerGrid__X_7gx">
        <div>
          <p class="courses_tag__nwY7p text_mono__fUGxY">Courses</p>
          <h1 class="courses_heading__O_rGM">The AOD Courses</h1>
        </div>
        <div class="courses_toggle__LE9rq text_monoS__oNkh6" data-od-id="view-toggle">
          <button id="toggle-editorial" class="active" onclick="setView('editorial')" data-od-id="toggle-editorial">
            <span>Editorial</span>
          </button>
          <button id="toggle-grid" onclick="setView('grid')" data-od-id="toggle-grid">
            <span>Grid</span>
          </button>
        </div>
        <p class="courses_subheading__bA37X">
          The most comprehensive online filmmaking academy.
        </p>
      </div>
    </header>

    <!-- Editorial View Section -->
    <section class="view_editorial editorial_editorial__n1sRa" id="editorial-view" data-od-id="editorial-view">
      ${buildEditorialCourses()}
    </section>

    <!-- Grid View Section -->
    <section class="view_grid grid_grid__4swZ5" id="grid-view" data-od-id="grid-view">
      ${buildGridCourses()}
    </section>
  </main>

  <!-- Footer Section -->
  <footer class="footer_footer__3kcQj global_padding__wOgxT" data-od-id="footer">
    <div class="footer_grid__mGC_Z">
      <div>
        <h2 class="footer_title">Join the AOD community now</h2>
        <p class="text_monoS__oNkh6" style="color:#888;margin-bottom:20px;letter-spacing:0.08em;">JOIN OUR EMAIL LIST</p>
        <form class="footer_email_form" id="email-signup" onsubmit="handleSubscribe(event)">
          <input type="email" id="email-input" class="footer_input" placeholder="Enter your email address" required>
          <button type="submit" class="footer_submit" aria-label="Submit email">
            ${svgArrow}
          </button>
        </form>
      </div>
      <div class="footer_col">
        <h3>Pages</h3>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/courses">Courses</a></li>
          <li><a href="/certification">Certification</a></li>
          <li><a href="/funding">Funding</a></li>
          <li><a href="/competition">Competition</a></li>
          <li><a href="/enterprise">Enterprise</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/faq">FAQ</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>
      <div class="footer_col">
        <h3>Courses</h3>
        <ul>
          ${coursesData.map(c => `<li><a href="#${c.slug}">${c.title}</a></li>`).join("\n          ")}
        </ul>
      </div>
      <div class="footer_col">
        <h3>Socials</h3>
        <ul>
          <li><a href="https://youtube.com" target="_blank" rel="noopener">YouTube &nearr;</a></li>
          <li><a href="https://instagram.com" target="_blank" rel="noopener">Instagram &nearr;</a></li>
        </ul>
      </div>
    </div>
    <div class="footer_bottom">
      <div>&copy; 2026 The Art of Documentary. All rights reserved.</div>
      <div>Built with high fidelity.</div>
    </div>
  </footer>

  <!-- Interactive Feedback Toast -->
  <div class="toast_msg" id="toast">Subscribed successfully! Welcome to AOD.</div>

  <script>
    function setView(view) {
      const isGrid = view === 'grid';
      document.body.classList.toggle('is-grid-view', isGrid);
      document.getElementById('toggle-editorial').classList.toggle('active', !isGrid);
      document.getElementById('toggle-grid').classList.toggle('active', isGrid);
      localStorage.setItem('aod_courses_view', view);
    }

    function toggleMenu() {
      const drawer = document.getElementById('menu-drawer');
      drawer.classList.toggle('is_open');
      if (drawer.classList.contains('is_open')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const drawer = document.getElementById('menu-drawer');
        if (drawer.classList.contains('is_open')) toggleMenu();
      }
    });

    function handleSubscribe(e) {
      e.preventDefault();
      const input = document.getElementById('email-input');
      if (input.value) {
        input.value = '';
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
      }
    }

    // Restore user view preference
    const savedView = localStorage.getItem('aod_courses_view');
    if (savedView) {
      setView(savedView);
    }
  </script>
</body>
</html>
`;

fs.writeFileSync("courses.html", htmlContent, "utf8");
console.log("courses.html created successfully, size:", htmlContent.length);

fs.writeFileSync("index.html", htmlContent, "utf8");
console.log("index.html created successfully");
