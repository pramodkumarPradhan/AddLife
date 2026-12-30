jQuery(function ($) {
  $(document).on('click', '.al-upload-btn', function (e) {
    e.preventDefault();
    var $picker = $(this).closest('.al-media-picker');
    var $urlInput = $picker.find('.al-media-url');
    var $preview = $picker.find('.al-media-preview');

    var frame = wp.media({
      title: 'Select Anatomy Image',
      button: { text: 'Use Selected Image' },
      library: { type: 'image' },
      multiple: false
    });

    frame.on('select', function () {
      var attachment = frame.state().get('selection').first().toJSON();
      if (attachment && attachment.url) {
        $urlInput.val(attachment.url);
        $preview.attr('src', attachment.url);
      }
    });

    frame.open();
  });
});
