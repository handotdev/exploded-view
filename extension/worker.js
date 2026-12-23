// Only run in the top frame of the tab the user invoked us on.
chrome.action.onClicked.addListener(async ({ id: tabId }) => {
  try {
    await chrome.action.setBadgeText({ tabId, text: '' });
    await chrome.action.setTitle({ tabId, title: 'Exploded View · Pick a component' });
    const [run] = await chrome.scripting.executeScript({ target: { tabId }, files: ['exploded.js'] });
    if (run?.result === 'unsupported') throw Error('Overlay is inert');
  } catch {
    // Chrome disallows injection on, for example, the Web Store and chrome://.
    await chrome.action.setTitle({
      tabId,
      title: 'Unavailable here. Try a normal web page, or allow file access for local HTML.',
    });
    await chrome.action.setBadgeBackgroundColor({ tabId, color: '#914020' });
    await chrome.action.setBadgeText({ tabId, text: 'N/A' });
  }
});

// A PNG makes one round trip inside the extension. Do not forward a capture
// from a different tab if focus changes while Chrome takes the screenshot.
chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if (
    message?.kind !== 'save-visible-png' ||
    sender.id !== chrome.runtime.id ||
    sender.frameId !== 0 ||
    !sender.tab?.active
  )
    return;
  const { id, windowId } = sender.tab;
  const sameTab = async () => {
    const [tab] = await chrome.tabs.query({ active: true, windowId });
    return tab?.id === id;
  };
  (async () => {
    if (!(await sameTab())) return reply(null);
    const png = await chrome.tabs.captureVisibleTab(windowId, { format: 'png' });
    reply((await sameTab()) ? { png } : null);
  })().catch(() => reply(null));
  return true;
});
