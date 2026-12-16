//set the url of the server you want to test your code with and start the development server using the following command:
// ng serve --proxy-config ./proxy/proxy.conf.mjs
const environments = {
    'example': 'https://k-state.primo.exlibrisgroup.com'
};

export const PROXY_TARGET = environments['example'];
console.log(`[proxy] Active proxy target: ${PROXY_TARGET}`);

// ILLiad Web Platform host for local development of the ILL "My Account" pane.
// Requests to /ill-data/** are proxied here and the ApiKey header is injected
// server-side (see proxy-utils.mjs -> loadIlliadApiKey), so the key never
// reaches the browser bundle.
export const ILLIAD_TARGET = process.env.ILLIAD_TARGET || 'https://ksu.illiad.oclc.org';
console.log(`[proxy] Active ILLiad target: ${ILLIAD_TARGET}`);
