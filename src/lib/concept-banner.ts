export const STORAGE_KEY = "concept-banner-dismissed";

// Runs while the HTML is parsed, so a dismissed banner never flashes on reload.
export const conceptBannerScript = `try{if(sessionStorage.getItem("${STORAGE_KEY}"))document.documentElement.dataset.bannerDismissed=""}catch{}`;
