// The extension's background script. It adds a right-click menu item for
// selected text. It never reads the page itself: Chrome hands it only the text
// the person selected. The checking happens on checker.html, using the same
// rules file and code as the website.

const MENU_ID = 'claims-facts-check';

function openChecker() {
  return chrome.tabs.create({ url: chrome.runtime.getURL('checker.html') });
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: MENU_ID,
    title: 'Check wording with Claims Facts',
    contexts: ['selection'],
  });
});

chrome.contextMenus.onClicked.addListener(async info => {
  if (info.menuItemId !== MENU_ID || !info.selectionText) return;
  // Session storage is cleared when the browser closes.
  await chrome.storage.session.set({ pendingText: info.selectionText });
  await openChecker();
});

// Clicking the toolbar button opens an empty checker.
chrome.action.onClicked.addListener(() => openChecker());
