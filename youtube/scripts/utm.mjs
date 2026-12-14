/**
 * YouTube açıklama ve yorumlarındaki logsiem.com bağlantılarına UTM ekler.
 * GA4 (G-DDM057XNSZ) bu parametreleri otomatik okur: Edinme > Trafik edinme
 * raporunda kaynak "youtube", kampanya video kimliği olarak görünür.
 *
 *   utm('https://logsiem.com/mcp', { campaign: 'video-01' })
 *   -> https://logsiem.com/mcp?utm_source=youtube&utm_medium=video&utm_campaign=video-01&utm_content=description
 */
export function utm(url, { campaign, medium = 'video', content = 'description' }) {
  if (!campaign) throw new Error('utm: campaign (video kimliği) zorunlu');
  const u = new URL(url);
  u.searchParams.set('utm_source', 'youtube');
  u.searchParams.set('utm_medium', medium);
  u.searchParams.set('utm_campaign', campaign);
  u.searchParams.set('utm_content', content);
  return u.toString();
}
