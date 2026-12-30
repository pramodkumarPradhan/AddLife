(function () {
  function setFieldValue(selectorList, value) {
    if (!selectorList || !value) return;
    var fields = document.querySelectorAll(selectorList);
    fields.forEach(function (field) {
      if (field.tagName === 'SELECT') {
        var matched = Array.from(field.options).find(function (opt) {
          return (
            opt.value.toLowerCase() === value.toLowerCase() ||
            opt.text.toLowerCase() === value.toLowerCase()
          );
        });
        if (matched) {
          field.value = matched.value;
        }
      } else {
        field.value = value;
      }
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  function initWidget(root) {
    var raw = root.getAttribute('data-al-config');
    if (!raw) return;

    var config;
    try {
      config = JSON.parse(raw);
    } catch (e) {
      return;
    }

    var regions = config.regions || {};
    var activeKey = config.defaultRegion || 'lower-back';

    var pills = root.querySelectorAll('.al-anatomy-pill');
    var hotspots = root.querySelectorAll('.al-anatomy-hotspot');
    var nameEl = root.querySelector('[data-al-field="name"]');
    var codeEl = root.querySelector('[data-al-field="code"]');
    var imageEl = root.querySelector('[data-al-field="image"]');
    var conditionsEl = root.querySelector('[data-al-field="conditions"]');
    var treatmentsEl = root.querySelector('[data-al-field="treatments"]');
    var descEl = root.querySelector('[data-al-field="description"]');
    var sessionEl = root.querySelector('[data-al-field="sessionTime"]');
    var focusEl = root.querySelector('[data-al-field="focus"]');
    var bookBtn = root.querySelector('[data-al-field="bookBtn"]');

    function selectRegion(regionKey) {
      var data = regions[regionKey];
      if (!data) return;
      activeKey = regionKey;

      pills.forEach(function (pill) {
        var isMatch = pill.getAttribute('data-region') === regionKey;
        pill.classList.toggle('is-active', isMatch);
        pill.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });

      hotspots.forEach(function (spot) {
        var isMatch = spot.getAttribute('data-region') === regionKey;
        spot.classList.toggle('is-active', isMatch);
        spot.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      });

      if (nameEl) nameEl.textContent = data.name || '';
      if (codeEl) codeEl.textContent = data.code || '';
      if (imageEl && data.image) {
        imageEl.src = data.image;
        imageEl.alt = data.imageAlt || data.name || '';
      }
      if (treatmentsEl) treatmentsEl.textContent = data.treatments || '';
      if (descEl) descEl.textContent = data.description || '';
      if (sessionEl) sessionEl.textContent = data.sessionTime || '';
      if (focusEl) focusEl.textContent = data.focus || '';
      if (bookBtn) bookBtn.textContent = 'Book Assessment for ' + (data.name || '');

      if (conditionsEl) {
        conditionsEl.innerHTML = '';
        (data.conditions || []).forEach(function (cond) {
          var tag = document.createElement('span');
          tag.className = 'al-anatomy-condition-tag';
          tag.textContent = cond;
          conditionsEl.appendChild(tag);
        });
      }
    }

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        selectRegion(pill.getAttribute('data-region'));
      });
    });

    hotspots.forEach(function (spot) {
      spot.addEventListener('click', function () {
        selectRegion(spot.getAttribute('data-region'));
      });
    });

    if (bookBtn) {
      bookBtn.addEventListener('click', function () {
        var data = regions[activeKey];
        if (!data) return;

        setFieldValue(config.bodyFieldSelector, data.bookingValue);
        setFieldValue(config.treatmentFieldSelector, data.bookingTreatment);

        var url = config.bookingUrl || '#appointment';
        if (url.charAt(0) === '#') {
          var target = document.querySelector(url);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }

        var separator = url.indexOf('?') === -1 ? '?' : '&';
        window.location.href =
          url +
          separator +
          'body_part=' +
          encodeURIComponent(data.bookingValue || '') +
          '&treatment=' +
          encodeURIComponent(data.bookingTreatment || '');
      });
    }

    // Preload all region images cleanly after page load
    window.addEventListener('load', function () {
      Object.keys(regions).forEach(function (key) {
        if (regions[key].image) {
          var img = new Image();
          img.src = regions[key].image;
        }
      });

      // Also apply URL query params if redirected from another page
      var params = new URLSearchParams(window.location.search);
      if (params.get('body_part')) {
        setFieldValue(config.bodyFieldSelector, params.get('body_part'));
      }
      if (params.get('treatment')) {
        setFieldValue(config.treatmentFieldSelector, params.get('treatment'));
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.al-anatomy-wrap').forEach(initWidget);
  });
})();
