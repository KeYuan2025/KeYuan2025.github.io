---
layout: default
title: "News"
permalink: /news/
author_profile: true
description: "Research updates, publications, awards, and student milestones from the iSHM Lab at Mississippi State University."
# For papers, use the first online publication date (YYYY-MM-DD), journal, title and url.
# Other entries may use YYYY-MM, with optional text and url.
announcements:
  - date: "2026-10"
    title: "Dr. Ke Yuan invited to serve on a USDA review panel"
  - date: "2026-08"
    title: "Welcome to the iSHM Lab, Md. Sazedur Rahman!"
    text: "Sazedur joins us as a Ph.D. student in mechanical engineering."
    url: /people/
  - date: "2026-08-17"
    title: "Characterizing the thermal behavior of large deployable mesh reflectors under spatially nonuniform radiation"
    journal: "International Journal of Aerospace Engineering"
    url: /publication/2026-08-17-deployable-reflectors
  - date: "2026-04"
    title: "Welcome to the iSHM Lab, Joao Camacho!"
    text: "Joao joins us as an undergraduate researcher in mechanical engineering."
    url: /people/
  - date: "2025-10-16"
    title: "Vibration measurement and modal identification of a beam using a novel robotic continuously scanning laser Doppler vibrometer system"
    journal: "Optics & Laser Technology"
    url: /publication/2025-12-01-robotic-csldv
  - date: "2025-10"
    title: "Welcome to the iSHM Lab, Amir Hossein Ebrahim Pour!"
    text: "Amir joins us as a Ph.D. student in mechanical engineering."
    url: /people/
  - date: "2025-08"
    title: "iSHM Lab established as part of IDEELab at Mississippi State University!"
  - date: "2025-08"
    title: "Dr. Ke Yuan joins Mississippi State University as an assistant professor of mechanical engineering"
  - date: "2025-05-19"
    title: "A novel misalignment angle correction method for vibration measurement of a rotating structure using an image-based tracking continuously scanning laser Doppler vibrometer"
    journal: "Optics & Laser Technology"
    url: /publication/2025-05-19-tracking-csldv
  - date: "2024-07-22"
    title: "Finite element modeling and modal testing of a wind turbine lattice tower component with interference pin connections"
    journal: "Journal of Vibration and Control"
    url: /publication/2024-07-22-interference-pin
---

<div id="main" class="lab-home">
  {% include sidebar.html %}
  <main>
    <header class="lab-heading">
      <div>
        <p>Intelligent Structural Health Monitoring Lab</p>
        <h1>{{ page.title }}</h1>
      </div>
      <img src="{{ '/images/plate-mode.svg' | relative_url }}" width="390" height="216" alt="">
    </header>
    {% if page.announcements.size > 0 %}
      {% assign news = page.announcements | sort: 'date' | reverse %}
      <div class="lab-research">
        {% for item in news %}
          {% assign year = item.date | slice: 0, 4 %}
          {% if year != previous_year %}
            <h2>{{ year }}</h2>
            {% assign previous_year = year %}
          {% endif %}
          <article>
            {% if item.journal %}
              <time datetime="{{ item.date | slice: 0, 7 }}">{{ item.date | date: "%B %Y" }}</time>
              <p>The paper “<a href="{{ item.url | relative_url | escape }}">{{ item.title | escape }}</a>” was published in <em>{{ item.journal | escape }}</em> on <time datetime="{{ item.date }}">{{ item.date | date: "%B %-d, %Y" }}</time>. <strong>Congratulations!</strong></p>
            {% else %}
              {% if item.date.size == 7 %}
                <time datetime="{{ item.date }}">{{ item.date | append: "-01" | date: "%B %Y" }}</time>
              {% else %}
                <time datetime="{{ item.date }}">{{ item.date | date: "%B %-d, %Y" }}</time>
              {% endif %}
              <div>
                <h3>{% if item.url %}<a href="{{ item.url | relative_url | escape }}">{{ item.title | escape }}</a>{% else %}{{ item.title | escape }}{% endif %}</h3>
                {% if item.text %}<p>{{ item.text | escape }}</p>{% endif %}
              </div>
            {% endif %}
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p class="lab-intro">There are no announcements yet. Explore our <a href="{{ '/publications/' | relative_url }}">latest publications</a> or <a href="{{ '/people/' | relative_url }}">meet the lab members</a>.</p>
    {% endif %}
  </main>
</div>
