/**
 * Press bios — "Copy" buttons on the bio gallery page (/bio-gallery/, /fr/bio-gallery/).
 * Copies the plain text of a bio (paragraphs separated by a blank line).
 * Buttons are rendered `hidden` and only revealed here, so nothing
 * non-functional shows when JavaScript is unavailable.
 */
(function() {
  'use strict';

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function() {
        if (!fallbackCopy(text)) { throw new Error('copy failed'); }
      });
    }
    return fallbackCopy(text) ? Promise.resolve() : Promise.reject(new Error('copy failed'));
  }

  function bioPlainText(textEl) {
    return Array.prototype.map.call(textEl.querySelectorAll('p'), function(p) {
      return p.textContent.replace(/\s+/g, ' ').trim();
    }).filter(Boolean).join('\n\n');
  }

  document.addEventListener('DOMContentLoaded', function() {
    const status = document.querySelector('[data-press-bio-status]');

    document.querySelectorAll('.press-bio').forEach(function(bio) {
      const btn = bio.querySelector('.press-bio-copy');
      const textEl = bio.querySelector('.press-bio-text');
      if (!btn || !textEl) { return; }

      const copyLabel = btn.dataset.copyLabel || 'Copy';
      const copiedLabel = btn.dataset.copiedLabel || 'Copied';
      let resetTimer = null;

      btn.hidden = false;
      btn.addEventListener('click', function() {
        copyText(bioPlainText(textEl)).then(function() {
          btn.textContent = copiedLabel;
          btn.classList.add('is-copied');
          if (status) { status.textContent = copiedLabel; }
          clearTimeout(resetTimer);
          resetTimer = setTimeout(function() {
            btn.textContent = copyLabel;
            btn.classList.remove('is-copied');
            if (status) { status.textContent = ''; }
          }, 2000);
        }).catch(function() {
          // Copy unavailable: select the text so the visitor can copy it manually
          const range = document.createRange();
          range.selectNodeContents(textEl);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        });
      });
    });
  });
})();
