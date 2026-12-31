---
layout: default
title: "News"
permalink: /news/
author_profile: true
description: "Research updates, publications, awards, and student milestones from the iSHM Lab at Mississippi State University."
# Each announcement has a date, a category below, and either an inline
# Markdown message or the fields shown for papers, patents, talks and students.
news_categories:
  paper: Papers
  patent: Patents
  funding: Funding
  award: Awards
  talk: Talks
  service: Service
  lab: Lab
announcements:
  - date: "2026-12"
    category: service
    message: "Dr. Ke Yuan was invited to serve as an **Associate Technical Editor** of [*Experimental Techniques*](https://link.springer.com/journal/40799), an interdisciplinary publication of the Society for Experimental Mechanics."
  - date: "2026-12"
    category: service
    message: "Dr. Ke Yuan was invited to serve on an **NSF review panel**."
  - date: "2026-12"
    category: service
    message: "Dr. Ke Yuan was invited to review proposals for the **Mississippi Research Alliance**."
  - date: "2026-10-17"
    category: paper
    title: "A Bi-stable icosahedral tensegrity structure with curved bar members"
    journal: "Thin-Walled Structures"
    url: /publication/2026-10-17-bistable-icosahedral-tensegrity
  - date: "2026-10-01"
    category: patent
    title: "Robotic Continuously Scanning Laser Vibrometer System for Vibration Measurement and Modal Identification of a Structure"
    patent_number: "US 2026/0298882 A1"
    url: /publication/2026-10-01-robotic-laser-vibrometer
  - date: "2026-10"
    category: service
    message: "Dr. Ke Yuan was invited to serve on a **USDA review panel**."
  - date: "2026-10"
    category: talk
    presentation_intro: "Amir gave an oral presentation at Mississippi State University’s Graduate Student Research Symposium. His talk was titled"
    title: "Quantitative Assessment of Impact Wrench Performance Under Realistic Bolted-Joint Loading"
  - date: "2026-08"
    category: lab
    student: "Sazedur"
    full_name: "Md. Sazedur Rahman"
    role: "a Ph.D. student"
  - date: "2026-08-17"
    category: paper
    title: "Characterizing the thermal behavior of large deployable mesh reflectors under spatially nonuniform radiation"
    journal: "International Journal of Aerospace Engineering"
    url: /publication/2026-08-17-deployable-reflectors
  - date: "2026-08"
    category: service
    title: "Dr. Ke Yuan was elected as a member of ASME’s Technical Committee on Multibody Systems and Nonlinear Dynamics"
    acronym: "TC-MSND"
    url: "https://tc-msnd.org/"
  - date: "2026-08"
    category: lab
    message: "The iSHM Lab joined **Siemens’ university program**."
  - date: "2026-06"
    category: funding
    message: "The iSHM Lab received internal funding from Mississippi State University’s Office of Research and Economic Development through its **Undergraduate Research Program**."
  - date: "2026-04"
    category: lab
    student: "Joao"
    full_name: "Joao Camacho"
    role: "an undergraduate researcher"
  - date: "2026-01"
    category: award
    title: "Best Paper Award (Third Place) at SEM’s IMAC-XLIV"
    text: "The Computer Vision and Laser Vibrometry Division honored our paper “Vibration Measurement of a Rotating Structure Using an Image-Based Tracking Continuously Scanning Laser Doppler Vibrometer with a Misalignment Angle.” Congratulations to all the authors!"
    url: "https://doi.org/10.13052/rp-9788743814177A08"
  - date: "2025-10-16"
    category: paper
    title: "Vibration measurement and modal identification of a beam using a novel robotic continuously scanning laser Doppler vibrometer system"
    journal: "Optics & Laser Technology"
    url: /publication/2025-12-01-robotic-csldv
  - date: "2025-10"
    category: lab
    student: "Amir"
    full_name: "Amir Hossein Ebrahim Pour"
    role: "a Ph.D. student"
  - date: "2025-08"
    category: lab
    label: Milestone
    message: "The **iSHM Lab** was established as part of **IDEELab** at Mississippi State University!"
  - date: "2025-08"
    category: lab
    label: Milestone
    message: "Dr. Ke Yuan joined Mississippi State University as an **assistant professor of mechanical engineering**."
---

<div id="main" class="lab-home">
  {% include sidebar.html %}
  <main class="lab-news">
    <h1>{{ page.title | escape }}</h1>
    {% if page.announcements.size > 0 %}
      {% assign news = page.announcements | sort: 'date' | reverse %}
      <div class="news-filters" role="group" aria-label="Filter news by category" hidden>
        <button type="button" data-filter="all" aria-controls="news-list" aria-pressed="true">All</button>
        {% for category in page.news_categories %}
          {% assign entries = news | where: "category", category[0] %}
          {% if entries.size > 0 %}
            <button type="button" data-filter="{{ category[0] | escape }}" aria-controls="news-list" aria-pressed="false">{{ category[1] | escape }}</button>
          {% endif %}
        {% endfor %}
      </div>
      <span class="visually-hidden" role="status" id="news-status"></span>
      <div id="news-list">
        {% for item in news %}
          {% assign month = item.date | slice: 0, 7 %}
          {% assign badge = item.category | capitalize %}
          <article class="news-entry" data-category="{{ item.category | escape }}">
            <time class="news-date" datetime="{{ month }}">{{ month | append: "-01" | date: "%b %Y" }}</time>
            <p>
              <span class="news-badge">{{ item.label | default: badge | escape }}</span>
              <span class="news-text">
                {% if item.journal %}
                  The paper “<a href="{{ item.url | relative_url | escape }}">{{ item.title | escape }}</a>” was published in <strong><em>{{ item.journal | escape }}</em></strong> on <time datetime="{{ item.date }}">{{ item.date | date: "%B %-d, %Y" }}</time>. <strong>Congratulations!</strong>
                {% elsif item.patent_number %}
                  Our U.S. patent application “<a href="{{ item.url | relative_url | escape }}">{{ item.title | escape }}</a>” (<strong>{{ item.patent_number | escape }}</strong>) was published on <time datetime="{{ item.date }}">{{ item.date | date: "%B %-d, %Y" }}</time>. <strong>Congratulations!</strong>
                {% elsif item.presentation_intro %}
                  {{ item.presentation_intro | escape }} “<strong>{{ item.title | escape }}</strong>.”
                {% elsif item.student %}
                  <strong><a href="{{ '/people/' | relative_url }}" title="{{ item.full_name | escape }}">{{ item.student | escape }}</a></strong> joins the lab as {{ item.role | escape }}, welcome!
                {% elsif item.acronym %}
                  {{ item.title | escape }} <span class="text-nowrap">(<a href="{{ item.url | relative_url | escape }}">{{ item.acronym | escape }}</a>).</span>
                {% elsif item.message %}
                  {{ item.message | markdownify | strip | remove: '<p>' | remove: '</p>' }}
                {% else %}
                  <strong>{% if item.url %}<a href="{{ item.url | relative_url | escape }}">{{ item.title | escape }}</a>{% else %}{{ item.title | escape }}{% endif %}</strong>{% if item.text %}. {{ item.text | escape }}{% endif %}
                {% endif %}
              </span>
            </p>
          </article>
        {% endfor %}
      </div>
      <script src="{{ '/assets/js/news-filter.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
    {% else %}
      <p class="lab-intro">There are no announcements yet. Explore our <a href="{{ '/publications/' | relative_url }}">latest publications</a> or <a href="{{ '/people/' | relative_url }}">meet the lab members</a>.</p>
    {% endif %}
  </main>
</div>
