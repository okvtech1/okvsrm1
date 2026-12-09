/* OKV DOWNLOAD LINKS - paste the Google Drive FILE ID for each file between the quotes.
   How to get it: open the file in Google Drive > Share > "Anyone with the link" > Copy link.
   The ID is the long part between /d/ and /view in that link, for example
   https://drive.google.com/file/d/1AbCdEfGhIjKlMnOp/view  ->  ID = 1AbCdEfGhIjKlMnOp
   Leave a value starting with PASTE_ until the file is ready: the old link (if any) is used then. */
window.OKV_DL_IDS = {
  windows:       '12DAQ3gg_o_r60xEPwRkmvgS01AmFvmU_',
  mac:           '12DAQ3gg_o_r60xEPwRkmvgS01AmFvmU_',
  mac_arm:       'PASTE_GDRIVE_ID_MAC_ARM_INSTALLER',
  mac_intel:     'PASTE_GDRIVE_ID_MAC_INTEL_INSTALLER',
  manual_admin:  'PASTE_GDRIVE_ID_MANUAL_ADMIN',
  manual_staff:  'PASTE_GDRIVE_ID_MANUAL_STAFF',
  manual_setup:  'PASTE_GDRIVE_ID_SETUP_GUIDE',
  manual_master: 'PASTE_GDRIVE_ID_MANUAL_MASTER'
};
window.OKV_DL = function (key, fallback) {
  var id = window.OKV_DL_IDS && window.OKV_DL_IDS[key];
  if (id && id.indexOf('PASTE_') !== 0) return 'https://drive.google.com/uc?export=download&id=' + encodeURIComponent(id);
  return fallback || '';
};
window.OKV_DL_READY = function (key) {
  var id = window.OKV_DL_IDS && window.OKV_DL_IDS[key];
  return !!(id && id.indexOf('PASTE_') !== 0);
};

/* Shows the download button under the success message once a form has been filed.
   It works on every page of this site: it watches for a visible "request received / thank you"
   message and adds the Download button(s) for the files that have an ID pasted above. */
(function () {
  var SUCCESS = /(received|filed|thank|submitted|sent|success|ready|download|activation|request)/i;
  var LABELS = { windows: 'Download the Windows installer', mac: 'Download the Mac installer' };
  function ready() {
    var out = [];
    ['windows', 'mac'].forEach(function (k) { if (window.OKV_DL_READY(k)) out.push(k); });
    return out;
  }
  function addBox(near) {
    if (document.getElementById('okvDlBox')) return;
    var keys = ready();
    if (!keys.length) return;
    var box = document.createElement('div');
    box.id = 'okvDlBox';
    box.className = 'text-center my-3';
    box.innerHTML = '<p class="mb-2"><b>Your download is ready:</b></p>' + keys.map(function (k) {
      return '<a class="btn btn-success btn-lg m-1" href="' + window.OKV_DL(k) + '" download>' + LABELS[k] + '</a>';
    }).join('');
    near.parentNode.insertBefore(box, near.nextSibling);
  }
  function scan() {
    if (document.getElementById('okvDlBox')) return;
    var els = document.querySelectorAll('[id]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!/(done|msg|banner|result|trialmsg|installmsg)/i.test(el.id)) continue;
      if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT' || el.tagName === 'SELECT') continue;
      if (el.closest && el.closest('form')) continue;
      var visible = el.offsetParent !== null || el.getClientRects().length > 0;
      var text = (el.textContent || '').trim();
      if (visible && text.length > 0 && SUCCESS.test(text)) { addBox(el); return; }
    }
  }
  var t = null;
  function later() { clearTimeout(t); t = setTimeout(scan, 150); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', later);
  else later();
  new MutationObserver(later).observe(document.body || document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'style'] });
})();
