// Canonical host enforcement: www.loveveryfans.com previously served the
// full site with a 200, so Google indexed www URLs as "Alternate page with
// proper canonical tag". 301 everything on www to the apex host.
export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  if (url.hostname === "www.loveveryfans.com") {
    url.hostname = "loveveryfans.com";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
};
