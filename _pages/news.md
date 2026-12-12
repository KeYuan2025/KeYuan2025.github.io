---
layout: default
title: "News"
permalink: /news/
author_profile: true
description: "Research updates, publications, awards, and student milestones from the iSHM Lab at Mississippi State University."
# Replace [] with a list. Each entry needs date (YYYY-MM-DD), title and text.
# Include a url when the announcement has a related page.
announcements: []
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
          {% assign year = item.date | date: "%Y" %}
          {% if year != previous_year %}
            <h2>{{ year }}</h2>
            {% assign previous_year = year %}
          {% endif %}
          <article>
            <time datetime="{{ item.date | date: '%Y-%m-%d' }}">{{ item.date | date: "%B %-d, %Y" }}</time>
            <div>
              <h3>{% if item.url %}<a href="{{ item.url | relative_url | escape }}">{{ item.title | escape }}</a>{% else %}{{ item.title | escape }}{% endif %}</h3>
              <p>{{ item.text | escape }}</p>
            </div>
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p class="lab-intro">There are no announcements yet. Explore our <a href="{{ '/publications/' | relative_url }}">latest publications</a> or <a href="{{ '/people/' | relative_url }}">meet the lab members</a>.</p>
    {% endif %}
  </main>
</div>
