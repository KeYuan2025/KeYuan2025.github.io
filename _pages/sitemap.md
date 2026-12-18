---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
---

<h2>Lab pages</h2>
<ul>
  <li><a href="{{ '/' | relative_url }}">{{ site.title | escape }}</a></li>
  {% for link in site.data.navigation.main %}
    <li><a href="{{ link.url | relative_url }}">{{ link.title | escape }}</a></li>
  {% endfor %}
</ul>

<h2>Publications and patents</h2>
<ul>
  {% for paper in site.publications reversed %}
    <li><a href="{{ paper.url | relative_url }}">{{ paper.title | escape }}</a></li>
  {% endfor %}
</ul>

<h2>Courses</h2>
<ul>
  {% assign courses = site.teaching | sort: "date" | reverse | group_by: "title" %}
  {% for course in courses %}
    <li>{{ course.name | escape }} ({% for offering in course.items %}<a href="{{ offering.url | relative_url }}">{{ offering.semester }} {{ offering.date | date: "%Y" }}</a>{% unless forloop.last %}, {% endunless %}{% endfor %})</li>
  {% endfor %}
</ul>
