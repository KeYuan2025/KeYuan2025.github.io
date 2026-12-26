---
layout: default
title: "News"
permalink: /news/
author_profile: true
description: "Research updates, publications, awards, and student milestones from the iSHM Lab at Mississippi State University."
# For papers, use the first online publication date (YYYY-MM-DD), journal, title and url.
# Other entries may use YYYY-MM, with optional text and url.
announcements:
  - date: "2026-12"
    title: "Dr. Ke Yuan invited to serve as an Associate Technical Editor of Experimental Techniques"
    text: "The journal is an interdisciplinary publication of the Society for Experimental Mechanics."
    url: "https://link.springer.com/journal/40799"
  - date: "2026-12"
    title: "Dr. Ke Yuan invited to serve on an NSF review panel"
  - date: "2026-12"
    title: "Dr. Ke Yuan invited to review proposals for the Mississippi Research Alliance"
  - date: "2026-10-17"
    title: "A Bi-stable icosahedral tensegrity structure with curved bar members"
    journal: "Thin-Walled Structures"
    url: /publication/2026-10-17-bistable-icosahedral-tensegrity
  - date: "2026-10-01"
    title: "Robotic Continuously Scanning Laser Vibrometer System for Vibration Measurement and Modal Identification of a Structure"
    patent_number: "US 2026/0298882 A1"
    url: /publication/2026-10-01-robotic-laser-vibrometer
  - date: "2026-10"
    title: "Dr. Ke Yuan invited to serve on a USDA review panel"
  - date: "2026-10"
    presentation_intro: "Amir gave an oral presentation at Mississippi State University’s Graduate Student Research Symposium. His talk was titled"
    title: "Quantitative Assessment of Impact Wrench Performance Under Realistic Bolted-Joint Loading"
  - date: "2026-08"
    student: "Sazedur"
    full_name: "Md. Sazedur Rahman"
    role: "a Ph.D. student"
  - date: "2026-08-17"
    title: "Characterizing the thermal behavior of large deployable mesh reflectors under spatially nonuniform radiation"
    journal: "International Journal of Aerospace Engineering"
    url: /publication/2026-08-17-deployable-reflectors
  - date: "2026-08"
    title: "Dr. Ke Yuan elected as a member of ASME’s Technical Committee on Multibody Systems and Nonlinear Dynamics"
    acronym: "TC-MSND"
    url: "https://tc-msnd.org/"
  - date: "2026-06"
    title: "The iSHM Lab receives internal funding from Mississippi State University’s Office of Research and Economic Development through its Undergraduate Research Program"
  - date: "2026-04"
    student: "Joao"
    full_name: "Joao Camacho"
    role: "an undergraduate researcher"
  - date: "2026-01"
    title: "Best Paper Award (Third Place) at SEM’s IMAC-XLIV"
    text: "The Computer Vision and Laser Vibrometry Division honored our paper “Vibration Measurement of a Rotating Structure Using an Image-Based Tracking Continuously Scanning Laser Doppler Vibrometer with a Misalignment Angle.” Congratulations to all the authors!"
    url: "https://doi.org/10.13052/rp-9788743814177A08"
  - date: "2025-10-16"
    title: "Vibration measurement and modal identification of a beam using a novel robotic continuously scanning laser Doppler vibrometer system"
    journal: "Optics & Laser Technology"
    url: /publication/2025-12-01-robotic-csldv
  - date: "2025-10"
    student: "Amir"
    full_name: "Amir Hossein Ebrahim Pour"
    role: "a Ph.D. student"
  - date: "2025-08"
    title: "iSHM Lab established as part of IDEELab at Mississippi State University!"
  - date: "2025-08"
    title: "Dr. Ke Yuan joins Mississippi State University as an assistant professor of mechanical engineering"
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
            {% elsif item.patent_number %}
              <time datetime="{{ item.date | slice: 0, 7 }}">{{ item.date | date: "%B %Y" }}</time>
              <p>Our U.S. patent application “<a href="{{ item.url | relative_url | escape }}">{{ item.title | escape }}</a>” ({{ item.patent_number | escape }}) was published on <time datetime="{{ item.date }}">{{ item.date | date: "%B %-d, %Y" }}</time>. <strong>Congratulations!</strong></p>
            {% else %}
              {% if item.date.size == 7 %}
                <time datetime="{{ item.date }}">{{ item.date | append: "-01" | date: "%B %Y" }}</time>
              {% else %}
                <time datetime="{{ item.date }}">{{ item.date | date: "%B %-d, %Y" }}</time>
              {% endif %}
              {% if item.presentation_intro %}
                <p>{{ item.presentation_intro | escape }} “<strong>{{ item.title | escape }}</strong>.”</p>
              {% elsif item.student %}
                <p><a href="{{ '/people/' | relative_url }}" title="{{ item.full_name | escape }}">{{ item.student | escape }}</a> joins the lab as {{ item.role | escape }}, welcome!</p>
              {% else %}
                <div>
                  {% if item.acronym and item.url %}
                    <h3>{{ item.title | escape }} <span class="text-nowrap">(<a href="{{ item.url | relative_url | escape }}">{{ item.acronym | escape }}</a>)</span></h3>
                  {% else %}
                    <h3>{% if item.url %}<a href="{{ item.url | relative_url | escape }}">{{ item.title | escape }}</a>{% else %}{{ item.title | escape }}{% endif %}</h3>
                  {% endif %}
                  {% if item.text %}<p>{{ item.text | escape }}</p>{% endif %}
                </div>
              {% endif %}
            {% endif %}
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p class="lab-intro">There are no announcements yet. Explore our <a href="{{ '/publications/' | relative_url }}">latest publications</a> or <a href="{{ '/people/' | relative_url }}">meet the lab members</a>.</p>
    {% endif %}
  </main>
</div>
