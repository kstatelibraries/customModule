export const illiadOptions = {
  groups: ['fac'/* Add Alma user group codes here - ie. 'ALUM','UNDGRDUR' */] as string[],
  // URL template for the ILLiad data source. The {user} placeholder is replaced
  // with the logged-in user's name by IllService.
  // - Development: the same-origin '/ill-data/...' path is handled by the
  //   webpack dev-server proxy (proxy/proxy.conf.mjs), which rewrites it to the
  //   ILLiad Web Platform API and injects the ApiKey server-side. No CORS, no
  //   separate server to maintain.
  // - Production: point this at your server-side proxy, e.g.
  //   'https://your-server.example.edu/illiad.php?user={user}'.
  remoteScript: '/ill-data/Transaction/UserRequests/{user}',
  boxTitle: 'Interlibrary Loan',
  // ILL account login link. Verify the exact ILLiad web client URL for KSU
  // (OCLC-hosted ILLiad typically uses https://<institution>.illiad.oclc.org/illiad.dll).
  illiadURL: 'https://ksu.illiad.oclc.org/illiad/',
};
