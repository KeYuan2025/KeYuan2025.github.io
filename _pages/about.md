---
layout: default
permalink: /
title: "Intelligent Structural Health Monitoring Lab"
description: "Dr. Ke Yuan’s iSHM Lab at Mississippi State University advances vibration measurement, structural dynamics, and intelligent diagnostics."
author_profile: true
---

<div id="main" class="lab-home">
  {% include sidebar.html %}
  <main>
    <header class="lab-heading">
      <div>
        <p>Mississippi State University</p>
        <h1>{{ page.title }}</h1>
        <p class="lab-tagline">
          Advancing Vibration Measurement.<br>
          Understanding Structural Dynamics.<br>
          Enabling Intelligent Diagnostics.
        </p>
      </div>
      <img src="{{ '/images/plate-mode.svg' | relative_url }}" width="390" height="216" alt="">
    </header>

    <div class="lab-intro">
      <p>The <strong>Intelligent Structural Health Monitoring (iSHM) Lab</strong> at Mississippi State University, directed by Dr. Ke Yuan, advances the science and technology of vibration measurement, structural dynamics, and intelligent diagnostics.</p>

      <p>Our research explores how emerging sensing technologies, robotics, and artificial intelligence can transform the way we measure, understand, and assess the health of structures and mechanical systems. We develop advanced non-contact vibration measurement techniques and combine them with physics-based modeling, signal processing, and machine learning to reveal complex dynamic behaviors, detect structural damage, and diagnose machinery faults.</p>

      <p>Our long-term vision is to enable <strong>autonomous measurement and intelligent health assessment of engineering systems</strong>.</p>
    </div>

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

    <section class="lab-sponsors" aria-labelledby="sponsors-heading">
      <h2 id="sponsors-heading">Sponsors</h2>
      <div class="sponsor-logos">
        <a href="https://www.msstate.edu/" title="Mississippi State University">
          <img src="{{ '/images/sponsors/msu.svg' | relative_url }}" width="266" height="132" alt="Mississippi State University">
        </a>
        <a class="sponsor-ored" href="https://www.ored.msstate.edu/" title="Office of Research and Economic Development">
          <img src="{{ '/images/sponsors/ored.webp' | relative_url }}" width="722" height="422" alt="MSU Office of Research and Economic Development">
        </a>
        <a href="https://www.bagley.msstate.edu/" title="James Worth Bagley College of Engineering">
          <img src="{{ '/images/sponsors/bagley.svg' | relative_url }}" width="800" height="800" alt="MSU James Worth Bagley College of Engineering">
        </a>
        <a href="https://www.me.msstate.edu/" title="Michael W. Hall School of Mechanical Engineering">
          <img src="{{ '/images/sponsors/mechanical-engineering.svg' | relative_url }}" width="800" height="800" alt="MSU Michael W. Hall School of Mechanical Engineering">
        </a>
        <a class="sponsor-industry" href="https://www.milwaukeetool.com/" title="Milwaukee Tool">
          <img src="{{ '/images/sponsors/milwaukee-tool.svg' | relative_url }}" width="210" height="100" alt="Milwaukee Tool">
        </a>
        <a class="sponsor-industry" href="https://www.siemens.com/en-us/" title="Siemens">
          <img src="{{ '/images/sponsors/siemens.svg' | relative_url }}" width="1000" height="159" alt="Siemens">
        </a>
      </div>
    </section>
  </main>
</div>
