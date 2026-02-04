const redirectUrl = "https://www.google.com/";
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => { //listener waits for tab to be updated to execute
  const thisUrl = new URL(tab.url); // url object for protocol determination

  if (thisUrl) {   //ensures present tab
    console.log("Current URL: ", thisUrl.hostname);
    console.log("Is allowed: " + isUrlAllowed(thisUrl));
    
     if (thisUrl.protocol == "https:" || thisUrl.protocol == "http:") {   //confines domain restriction to http or https
       if (!isUrlAllowed(thisUrl) ) {chrome.tabs.update(tabId, { url: redirectUrl });}
       }
     }
});

//function takes url and compares it to the list of those allowed
function isUrlAllowed(url) {
    const urlPlaceholder = new URL(url);
    return !blockList.includes(normalize(urlPlaceholder.hostname)); 
}
//normalizes url, removing www. if present
function normalize(url) {
  return url.replace(/^www\./, '');
}

const blockList = [
  "100searchengines.com",
  "about.com",
  "alleba.com",
  "alltheweb.com",
  "altavista.com",
  "andisearch.com",
  "ask.com",
  "baidu.com",
  "bing.com",
  "blackle.com",
  "boardreader.com",
  "brainboost.com",
  "brave.com",
  "chatgpt.com/?hints=search",
  "clusterlabs.io",
  "daum.net",
  "demonoid.com",
  "desearch.com",
  "dogpile.com",
  "duckduckgo.com",
  "ecosia.org",
  "egerin.com",
  "ekoru.org",
  "entireweb.com",
  "etools.ch",
  "excite.com",
  "gibiru.com",
  "gigablastsearchengine.com",
  "givewater.com",
  "go.com",
  "goo.ne.jp",
  "infinitysearch.se",
  "info.com",
  "infospace.com",
  "kagi.com",
  "kartoo.com",
  "komo.ai",
  "krugle.com",
  "lycos.com",
  "mamma.com",
  "melanto.com",
  "metacrawler.com",
  "metager.org",
  "mobissimo.com",
  "mojeek.com",
  "nate.com",
  "naver.com",
  "onet.pl",
  "oscobo.com",
  "parsijoo.ir",
  "perplexity.ai",
  "petalsearchengine.com",
  "phind.com",
  "presearch.com",
  "queye.co",
  "qwant.com",
  "rambler.ru",
  "scoutgps.com",
  "search.ch",
  "search.com",
  "search.lilo.org",
  "searchalot.com",
  "searchencrypt.com",
  "searx.be",
  "seekr.com",
  "sevasearch.org",
  "so.com",
  "sogou.com",
  "startpage.com",
  "swisscows.com",
  "tineye.com",
  "toolai.io",
  "webcrawler.com",
  "weboasis.su",
  "wiki.com",
  "wolframalpha.com",
  "yacy.net",
  "yahoo.com",
  "yandex.com",
  "yep.com",
  "yippysearchengine.com",
  "you.com",
  "youdao.com",
  "zapmeta.com",
  "zettair.com",
];
