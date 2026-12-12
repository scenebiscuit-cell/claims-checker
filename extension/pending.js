// Hands the selected text (if any) to the shared app.js, then forgets it.
// Loaded before app.js on checker.html. Doesn't touch the page itself.
globalThis.claimsFactsPendingText = async () => {
  const session = globalThis.chrome?.storage?.session;
  if (!session) return ''; // opened outside the extension
  const { pendingText } = await session.get('pendingText');
  if (pendingText) await session.remove('pendingText');
  return pendingText || '';
};
