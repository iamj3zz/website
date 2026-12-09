---
layout: portfolio
title: Bio Gallery
permalink: /bio-gallery/
lang: en
lang_alternate: /fr/bio-gallery/
description: "High-resolution press photos and artist portraits of J3ZZ available for download. Professional images for media, press kits, and promotional use."
image: /assets/bio/gallery/photo-01.jpg
page_type: bio-gallery
links:
  # - title: CV
  #   url: /assets/bio/cv.pdf
  # - title: Press Kit
  #   url: /assets/bio/press-kit.pdf
  - title: Pictures
    url: /bio-gallery/
  - title: Bios
    url: /bio-gallery/#press-bios
  - title: IMDb
    url: https://www.imdb.com/name/nm6903099/
gallery_images:
  - filename: photo-01.jpg
    hires: photo-01-hires.jpg
    caption: "J3ZZ by Krisztian Brego, at Lovasut theatre, Budapest - Hungary, 2020"
  - filename: photo-02.jpg
    hires: photo-02-hires.jpg
    caption: "J3ZZ by Krisztian Brego, Budapest - Hungary, 2020"
  - filename: photo-03.jpg
    hires: photo-03-hires.jpg
    caption: "J3ZZ by Zita Laura Szasz, Budapest - Hungary, 2019"
  - filename: photo-10.jpg
    hires: photo-10-hires.jpg
    caption: "J3ZZ, Budapest - Hungary, 2020"
  - filename: photo-14.jpg
    hires: photo-14-hires.jpg
    caption: "J3ZZ, Budapest - Hungary, 2020"
  - filename: photo-16.jpg
    hires: photo-16-hires.jpg
    caption: "J3ZZ by Zita Laura Szasz, Budapest - Hungary, 2019"
  - filename: photo-21.jpg
    hires: photo-21-hires.jpg
    caption: "J3ZZ by Olivier Padre, at Nuit des musiques experimentales festival, Saint-Paul - Réunion Island, 2023"
  - filename: photo-22.jpg
    hires: photo-22-hires.jpg
    caption: "J3ZZ by Olivier Padre, at Nuit des musiques experimentales festival, Saint-Paul - Réunion Island, 2023"
# Ready-to-use press bios (third person), shortest first.
# Word counts shown on the page are computed automatically — just edit the text.
# Markdown is allowed (*italics* for titles; blank line = new paragraph).
press_bios:
  - text: |-
      J3ZZ is a new media artist, composer and violinist from Réunion Island working with living systems.
  - text: |-
      J3ZZ is a French new media artist, composer and violinist from Réunion Island. After a decade on stage and in film scoring, he moved towards sensor-driven installations where sound, light and living systems converge. His work captures the bioelectrical signals of plants and turns them into music and generative visuals in real time. His immersive audiovisual performance *Racines & Résonances* has toured Hungary, Réunion Island, Mauritius and France since 2019, and his installations have been shown in Debrecen (Hungary), Budapest (Hungary) and Nicosia (Cyprus). Every work is human-made, without generative AI.
  - text: |-
      J3ZZ is a French new media artist, composer and violinist from Réunion Island. Trained as a violinist and shaped by a decade of live performance and cross-cultural collaboration across Europe, he moved through film scoring and stage composition towards immersive, sensor-driven installations where sound, light and living systems converge.

      At the heart of his practice is biosonification: bioelectrical sensors pick up the signals of plants and turn them in real time into music and generative visuals. His immersive audiovisual performance *Racines & Résonances* has toured Hungary, Réunion Island, Mauritius and France since 2019, and his *Biosonification Workshops* invite audiences from schoolchildren to festival-goers to compose with plants. His installations include *IRIS* at the Csokonai Theatre in Debrecen (Hungary), *Unbalanced Forces* at Lábor Gallery in Budapest (Hungary) and *Park in Progress* in the UN buffer zone in Nicosia (Cyprus).

      His tools are built around each project: modular synthesis, ambisonics, Max/MSP, TouchDesigner and a sensor-augmented violin that serves as both instrument and controller. He also composes for film and stage, and performs as a violinist, electronic musician and laserist. Every work is human-made, without generative AI.
---

{% assign _lang = page.lang | default: 'en' %}
{% assign _trans = site.data.translations %}

<section class="bio-section">
  <div class="bio-links">
    {% for link in page.links %}
      <a href="{{ link.url }}" class="bio-link{% if link.url == page.url %} active{% endif %}" {% if link.url contains 'http' %}target="_blank" rel="noopener noreferrer"{% endif %}>{{ link.title }}</a>
    {% endfor %}
  </div>

  <div class="bio-gallery-intro">
    <div class="download-instructions">
      <strong>{{ _trans.bio_gallery.press_title[_lang] }}</strong>
      <p>{{ _trans.bio_gallery.press_intro[_lang] }}</p>
      <ol>
        <li>{{ _trans.bio_gallery.instruction_open[_lang] }}</li>
        <li>{{ _trans.bio_gallery.instruction_download_pre[_lang] }} <strong>{{ _trans.bio_gallery.download_link[_lang] }}</strong> {{ _trans.bio_gallery.instruction_download_post[_lang] }}</li>
        <li><strong>{{ _trans.bio_gallery.instruction_credit[_lang] }}</strong></li>
      </ol>
    </div>
  </div>

  <div class="module-image-grid">
  <div class="image-grid grid-4">
    {% for photo in page.gallery_images %}
    <div class="grid-item">
      <div class="gallery-image-qr" id="gallery-qr-{{ forloop.index }}"></div>
      <span class="gallery-image-caption">{{ photo.caption }}</span>
      <img src="/assets/bio/gallery/{{ photo.filename }}"
           alt="{{ photo.caption }}"
           class="grid-image"
           data-lightbox="true"
           data-caption="{{ photo.caption }}"
           loading="lazy">
      {% if photo.credit %}<span class="gallery-photo-credit">{{ photo.credit }}</span>{% endif %}
      {% if photo.hires %}
      <a href="/assets/bio/gallery/hires/{{ photo.hires }}"
         class="gallery-download-link"
         download>{{ _trans.bio_gallery.download_link[_lang] }}</a>
      {% endif %}
    </div>
    {% endfor %}
  </div>
  </div>

  {% if page.press_bios %}
  <div class="press-bios" id="press-bios">
    <h2 class="press-bios-title">{{ _trans.bio_gallery.bios_title[_lang] }}</h2>
    <p class="press-bios-intro">{{ _trans.bio_gallery.bios_intro[_lang] }}</p>
    {% for bio in page.press_bios %}
    {% comment %} Word count: standalone punctuation (French " : ") is not a word {% endcomment %}
    {% assign _words = bio.text | replace: ' : ', ' ' | replace: ' ; ', ' ' | strip_html | number_of_words %}
    <div class="press-bio">
      <div class="press-bio-header">
        <span class="press-bio-count" id="press-bio-count-{{ forloop.index }}">{{ _words }} {{ _trans.bio_gallery.bios_words[_lang] }}</span>
        <button type="button" class="press-bio-copy" aria-describedby="press-bio-count-{{ forloop.index }}" data-copy-label="{{ _trans.bio_gallery.bios_copy[_lang] }}" data-copied-label="{{ _trans.bio_gallery.bios_copied[_lang] }}" hidden>{{ _trans.bio_gallery.bios_copy[_lang] }}</button>
      </div>
      <div class="press-bio-text">{{ bio.text | markdownify }}</div>
    </div>
    {% endfor %}
    <p class="visually-hidden" aria-live="polite" data-press-bio-status></p>
  </div>
  {% endif %}

  <div class="bio-gallery-note">
    <p>{{ _trans.bio_gallery.contact_note[_lang] }} <a href="mailto:contact@j3zz.com">contact@j3zz.com</a></p>
  </div>
</section>
