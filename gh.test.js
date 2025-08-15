let page;

beforeEach(async () => {
  page = await browser.newPage();
  await page.goto("https://github.com/team");
});

afterEach(() => {
  page.close();
});

describe("Github page tests", () => {
  test("The h1 header content", async () => {
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector("h1", { timeout: 10000 });
    const title2 = await page.title();
    expect(title2).toEqual(
      "GitHub · Build and ship software on a single, collaborative platform · GitHub"
    );
  }, 15000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toEqual("#start-of-content");
  }, 10000);

  test("The page contains Sign in button", async () => {
    const btnSelector = ".btn-large-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, {
      visible: true,
      timeout: 10000,
    });
    const actual = await page.$eval(btnSelector, (link) => link.textContent);
    expect(actual).toContain(" Get started with Team");
  }, 15000);
});

describe("Three GitHub header validation tests", () => {

  test("Сontents of the GitHub Copilot header", async () => {
    const product = await page.$("li:nth-child(1) button:nth-child(1)");
    const copital = await page.waitForXPath(
      "//div[normalize-space()='GitHub Copilot']"
    );
    const expected = "AI that builds with you";
    await product.hover();
    await copital.click();
    await page.waitForSelector("#hero-section-brand-heading", { timeout: 10000 });
    const actual = await page.$eval("#hero-section-brand-heading", (el) => el.textContent);
    expect(actual).toContain(expected);
  });

  test("Сontents of the GitHub Resurce header", async () => {
    const resurce = await page.$("li:nth-child(3) button:nth-child(1)");
    const al = await page.waitForXPath(
      "(//a[@class='HeaderMenu-dropdown-link d-block no-underline position-relative py-2 Link--secondary'][normalize-space()='AI'])[1]"
    );
    const expected = "AI";
    await resurce.hover();
    await al.click();
    await page.waitForSelector(".Primer_Brand__Heading-module__Heading___IVpmp.Primer_Brand__Heading-module__Heading-font--hubot-sans___w3_5f.Primer_Brand__Heading-module__Heading--1___Ufc7G.Primer_Brand__Heading-module__Heading--weight-semibold___NMvbh.Primer_Brand__Heading-module__Heading--stretch-condensed____i8A2", { timeout: 10000 });
    const actual = await page.$eval(".Primer_Brand__Heading-module__Heading___IVpmp.Primer_Brand__Heading-module__Heading-font--hubot-sans___w3_5f.Primer_Brand__Heading-module__Heading--1___Ufc7G.Primer_Brand__Heading-module__Heading--weight-semibold___NMvbh.Primer_Brand__Heading-module__Heading--stretch-condensed____i8A2", (el) => el.textContent);
    expect(actual).toContain(expected);
  });

  test("Сontents of the GitHub Pricing header", async () => {
    const pricing = await page.$("a.HeaderMenu-link.no-underline.px-0.px-lg-2.py-3.py-lg-2.d-block.d-lg-inline-block");
    const expected = "Try the Copilot-powered platform";
    await pricing.click();
    await page.waitForSelector("h1[class='h2-mktg']", { timeout: 15000 });
    const actual = await page.$eval("h1[class='h2-mktg']", (el) => el.textContent);
    expect(actual).toContain(expected);
  });
});
