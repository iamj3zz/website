---
layout: portfolio
title: Galerie Bio
permalink: /fr/bio-gallery/
lang: fr
lang_alternate: /bio-gallery/
description: "Photos haute résolution et portraits de J3ZZ disponibles au téléchargement. Images professionnelles pour les médias, dossiers de presse et usage promotionnel."
image: /assets/bio/gallery/photo-01.jpg
page_type: bio-gallery
links:
  # - title: CV
  #   url: /assets/bio/cv.pdf
  # - title: Press Kit
  #   url: /assets/bio/press-kit.pdf
  - title: Photos
    url: /fr/bio-gallery/
  - title: Bios
    url: /fr/bio-gallery/#press-bios
  - title: IMDb
    url: https://www.imdb.com/name/nm6903099/
gallery_images:
  - filename: photo-01.jpg
    hires: photo-01-hires.jpg
    caption: "J3ZZ par Krisztian Brego, au Lovasut theatre, Budapest - Hongrie, 2020"
  - filename: photo-02.jpg
    hires: photo-02-hires.jpg
    caption: "J3ZZ par Krisztian Brego, Budapest - Hongrie, 2020"
  - filename: photo-03.jpg
    hires: photo-03-hires.jpg
    caption: "J3ZZ par Zita Laura Szasz, Budapest - Hongrie, 2019"
  - filename: photo-10.jpg
    hires: photo-10-hires.jpg
    caption: "J3ZZ, Budapest - Hongrie, 2020"
  - filename: photo-14.jpg
    hires: photo-14-hires.jpg
    caption: "J3ZZ, Budapest - Hongrie, 2020"
  - filename: photo-16.jpg
    hires: photo-16-hires.jpg
    caption: "J3ZZ par Zita Laura Szasz, Budapest - Hongrie, 2019"
  - filename: photo-21.jpg
    hires: photo-21-hires.jpg
    caption: "J3ZZ par Olivier Padre, au festival Nuit des musiques expérimentales, Saint-Paul - Île de la Réunion, 2023"
  - filename: photo-22.jpg
    hires: photo-22-hires.jpg
    caption: "J3ZZ par Olivier Padre, au festival Nuit des musiques expérimentales, Saint-Paul - Île de la Réunion, 2023"
# Biographies presse prêtes à l'emploi (troisième personne), de la plus courte à la plus longue.
# Le nombre de mots affiché est calculé automatiquement — il suffit de modifier le texte.
# Markdown autorisé (*italique* pour les titres ; ligne vide = nouveau paragraphe).
press_bios:
  - text: |-
      J3ZZ est un artiste des nouveaux médias, compositeur et violoniste réunionnais travaillant avec le vivant.
  - text: |-
      J3ZZ est un artiste des nouveaux médias, compositeur et violoniste français originaire de La Réunion. Après une décennie de scène et de musique de film, sa pratique s'est tournée vers des installations pilotées par des capteurs, où le son, la lumière et le vivant se rencontrent. Il capte les signaux bioélectriques des plantes et les transforme en temps réel en musique et en visuels génératifs. Sa performance audiovisuelle immersive *Racines & Résonances* tourne en Hongrie, à La Réunion, à Maurice et en France depuis 2019, et ses installations ont été présentées à Debrecen (Hongrie), Budapest (Hongrie) et Nicosie (Chypre). Chaque œuvre est faite main, sans IA générative.
  - text: |-
      J3ZZ est un artiste des nouveaux médias, compositeur et violoniste français originaire de La Réunion. Formé au violon et façonné par une décennie de scène et de collaborations interculturelles à travers l'Europe, il est passé par la musique de film et la composition pour la scène avant de se tourner vers des installations immersives pilotées par des capteurs, où le son, la lumière et le vivant se rencontrent.

      Au cœur de sa pratique se trouve la biosonification : des capteurs bioélectriques enregistrent les signaux des plantes et les transforment en temps réel en musique et en visuels génératifs. Sa performance audiovisuelle immersive *Racines & Résonances* tourne en Hongrie, à La Réunion, à Maurice et en France depuis 2019, et ses *Ateliers de Biosonification* invitent des publics variés, des enfants des écoles aux festivaliers, à composer avec les plantes. Parmi ses installations figurent *IRIS* au théâtre Csokonai de Debrecen (Hongrie), *Unbalanced Forces* à la galerie Lábor de Budapest (Hongrie) et *Park in Progress* dans la zone tampon de l'ONU à Nicosie (Chypre).

      Ses outils sont assemblés autour de chaque projet : synthèse modulaire, ambisonie, Max/MSP, TouchDesigner et un violon augmenté de capteurs, à la fois instrument et contrôleur. Il compose également pour le cinéma et la scène, et se produit comme violoniste, musicien électronique et laseriste. Chaque œuvre est faite main, sans IA générative.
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
