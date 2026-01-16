export function getAttributionData() {
  try {


    const params = new URLSearchParams(window.location.search);
    const referrer = document.referrer || '';
    const hostname = window.location.hostname;

    const utm = {
      source: params.get('utm_source') || '',
      medium: params.get('utm_medium') || '',
      campaign: params.get('utm_campaign') || '',
      term: params.get('utm_term') || '',
      content: params.get('utm_content') || '',
    };

    const searchEngines = ['google.', 'bing.', 'yahoo.', 'duckduckgo.', 'baidu.', 'ask.', 'aol.'];
    const socialDomains = ['facebook.', 'instagram.', 'linkedin.', 'twitter.', 't.co', 'youtube.', 'pinterest.', 'reddit.'];

    let category = 'unknown';

    if (utm.medium.match(/(cpc|ppc|ads|paid)/i)) {
      category = 'paid';
    } else if (searchEngines.some((s) => referrer.includes(s)) && !utm.source) {
      category = 'organic';
    } else if (socialDomains.some((s) => referrer.includes(s) || utm.source.includes(s))) {
      category = 'social';
    } else if (referrer && !referrer.includes(hostname)) {
      category = 'referral';
    } else if (!referrer && !utm.source) {
      category = 'direct';
    }

    const attributionData = {
      category,
      referrer,
      landingPage: window.location.href,
      timestamp: new Date().toISOString(),
      ...utm,
    };

    localStorage.setItem('attribution', JSON.stringify(attributionData));

    return attributionData;

  } catch (error) {

  }

}

export function getStoredAttribution() {
  try {
    
    const stored = localStorage.getItem('attribution');
    return stored ? JSON.parse(stored) : {};

  } catch (error) {

  }

}