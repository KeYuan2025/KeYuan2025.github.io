---
layout: default
permalink: /
title: "Intelligent Structural Health Monitoring Lab"
description: "Ke Yuan’s iSHM Lab at Mississippi State University studies robotic laser vibrometry, structural dynamics, and vibration-based damage detection."
author_profile: true
---

<div id="main" class="lab-home">
  {% include sidebar.html %}
  <main>
    <header class="lab-heading">
      <div>
        <p>Mississippi State University</p>
        <h1>{{ page.title }}</h1>
      </div>
      <img src="{{ '/images/plate-mode.svg' | relative_url }}" width="390" height="216" alt="">
    </header>

    <p class="lab-intro">Led by Dr. Ke Yuan, the iSHM Lab develops non-contact methods to measure vibration and detect structural damage. We use digital twins to plan scans and laser Doppler vibrometers on robots and other moving platforms to map how structures vibrate.</p>

    <div class="lab-links">
      <a href="{{ '/people/' | relative_url }}">Meet the team <span aria-hidden="true">→</span></a>
      <a href="{{ '/publications/' | relative_url }}">View publications <span aria-hidden="true">→</span></a>
    </div>

    <section class="lab-research" aria-labelledby="research-heading">
      <h2 id="research-heading">Research highlights</h2>
      <article>
        <h3><a href="{{ '/publication/2025-12-01-robotic-csldv' | relative_url }}">Robotic laser vibrometry</a></h3>
        <p>Our robotic laser vibrometer recorded 80,000 measurements in 20 seconds across five scans of a beam. From these measurements, we identified its first bending mode shape.</p>
      </article>
      <article>
        <h3><a href="{{ '/publication/2024-11-22-tensegrity-structure' | relative_url }}">Structural dynamics and modal analysis</a></h3>
        <p>A mirror and a 3D laser vibrometer let us identify 15 vibration modes of a tensegrity column, distinguishing the twist of the column from the bending of individual cables.</p>
      </article>
      <article>
        <h3><a href="{{ '/publication/2023-10-02-damage-random' | relative_url }}">Vibration-based damage detection</a></h3>
        <p>We located damage in a randomly excited beam by analyzing the curvature of its mode shapes. The method requires no prior measurements of the undamaged beam.</p>
      </article>
    </section>
  </main>
</div>
