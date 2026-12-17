import { JSDOM } from "jsdom";

function printReport(pages) {
  console.log("============");
  console.log("REPORT");
  console.log("============");
  const sortedPages = sortPages(pages);
  for (const page of sortedPages) {
    const url = page[0];
    const hits = page[1];
    console.log(`Found ${hits} links to page: ${url}`);
  }
  console.log("============");
  console.log("END REPORT");
  console.log("============");
}

function sortPages(pages) {
  const pagesArr = Object.entries(pages);
  pagesArr.sort((a, b) => {
    const aHits = a[1];
    const bHits = b[1];
    return b[1] - a[1];
  });

  return pagesArr;
}

export { sortPages, printReport };
