export { normalizeURL, getURLsFromHTML };
import { JSDOM } from "jsdom";

function getURLsFromHTML(htmlBody, baseURL) {
  const urls = [];
  const dom = new JSDOM(htmlBody);
  const linkElements = dom.window.document.querySelectorAll("a");
  for (const linkElement of linkElements) {
    if (linkElement.href.slice(0, 1) === "/") {
      //Relative URL
      try {
        const urlObg = new URL(`${baseURL}${linkElement.href}`);
        urls.push(urlObg.href);
      } catch (err) {
        console.log(`error with relative url: ${err.message}`);
      }
    } else {
      //Absolute URL
      try {
        const urlObg = new URL(linkElement.href);
        urls.push(urlObg.href);
      } catch (err) {
        console.log(`error with absolute url: ${err.message}`);
      }
    }
  }
  return urls;
}

function normalizeURL(urlString) {
  const urlObj = new URL(urlString);

  const hostPath = `${urlObj.hostname}${urlObj.pathname}`;

  if (hostPath.length > 0 && hostPath.slice(-1) === "/") {
    //Everything but the last character
    return hostPath.slice(0, -1);
  }
  return hostPath;
}
