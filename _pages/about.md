---
permalink: /
title: ""
author_profile: true
classes: page--wide
redirect_from: 
  - /about/
  - /about.html
---

{% include base_path %}

<div class="home-compact">

  <div class="home-row">
    <div class="home-col">
      <section class="home-block">
        <h2>About Me</h2>
        <p>
          I’m a Machine Learning Engineer at <strong>Contrast AI</strong>, where I develop image-to-image models that synthesize contrast-enhanced medical scans from non-contrast ones. My work focuses on cross-domain image translation that preserves anatomical and structural fidelity while achieving a high lesion enhancement rate with a low false-positive rate.
        </p>
        <p>
          I also collaborate on research at <strong>SRTA-City</strong> with <a href="https://www.linkedin.com/in/shaimaalazem">Prof. Shaimaa Lazem</a> across projects in explainable NLP and LLM evaluation, where I am currently working on automating the evaluation pipeline for educational Arabic LLMs. I earned my B.Sc. from <strong>Alexandria University</strong>, where my thesis applied graph-transformers to EEG signals to differentiate Alzheimer’s disease from frontotemporal dementia.
        </p>
      </section>

      <section class="home-block">
        <div class="home-section-head">
          <h2>Publications</h2>
          <div class="home-section-actions">
            <a href="{{ base_path }}/publications/">View all &rarr;</a>
          </div>
        </div>
        <ul class="pub-list">
          <li class="pub-list__item">
            <a class="pub-list__title" href="https://doi.org/10.1088/2057-1976/ae451c">A New Graph-Transformer Framework for EEG-Based Differentiation of Alzheimer's Disease and Frontotemporal Dementia</a>
            <span class="pub-list__meta">
              A. S. Eltrass, <strong>Y. Tageldin</strong>, H. H. Farag · <em>Biomedical Physics &amp; Engineering Express</em>, 2026 ·
              <a href="https://github.com/yosftag1/eeg-alzheimer-classification">Code</a> ·
              <a href="{{ base_path }}/portfolio/eeg-alzheimer-classification/">Project</a>
            </span>
          </li>
          <li class="pub-list__item">
            <a class="pub-list__title" href="https://doi.org/10.1038/s41598-025-13452-y">A Data Centric HitL Framework for Conducting a Systematic Error Analysis of NLP Datasets using Explainable AI</a>
            <span class="pub-list__meta">
              A. El-Sayed*, A. Nasr*, <strong>Y. Mohamed</strong>*, et al. · <em>Scientific Reports</em>, 2025 ·
              <a href="{{ base_path }}/portfolio/xai-framework/">Project</a>
            </span>
          </li>
          <li class="pub-list__item">
            <a class="pub-list__title" href="{{ base_path }}/portfolio/llm-evaluation-framework/">A Comparative Framework for Evaluating Arabic LLMs in Educational Conversational Applications</a>
            <span class="pub-list__meta">
              S. Lazem, <strong>Y. Tageldin</strong>, A. Nasr, et al. · <em>Language Resources and Evaluation</em>, under review ·
              <a href="https://github.com/yosftag1/arabic-llm-evaluation-framework">Code</a>
            </span>
          </li>
        </ul>
      </section>
    </div>

    <div class="home-col">
      <section class="home-block">
        <h2>Currently Working On</h2>
        <ul class="home-list">
          {% for item in site.data.current_work %}
          <li>
            <strong>{{ item.title }}</strong>{% if item.summary %}: {{ item.summary }}{% endif %}{% if item.link %} (<a href="{{ item.link }}">{{ item.link_label | default: "details" }}</a>){% endif %}
          </li>
          {% endfor %}
        </ul>
      </section>

      <section class="home-block">
        <h2>Interests</h2>
        <ul class="home-list">
          <li><strong>Vision</strong>: image-to-image translation, restoration, and multimodal models</li>
          <li><strong>Biomedical AI</strong>: medical imaging and biosignals such as EEG</li>
          <li><strong>Trustworthy AI</strong>: explainability, evaluation, and model reliability and alignment</li>
        </ul>
      </section>
    </div>
  </div>

  <div class="projects-carousel" data-projects-carousel>
    <div class="home-section-head">
      <h2>Selected Projects</h2>
      <div class="home-section-actions">
        <div class="projects-carousel__controls" aria-label="Scroll projects">
          <button type="button" class="projects-carousel__btn" data-carousel-prev aria-label="Previous projects">&#8249;</button>
          <button type="button" class="projects-carousel__btn" data-carousel-next aria-label="Next projects">&#8250;</button>
        </div>
        <a href="{{ base_path }}/portfolio/">View all &rarr;</a>
      </div>
    </div>

    <div class="projects-carousel__viewport" tabindex="0" aria-label="Selected projects horizontal list">
      <div class="projects-carousel__track">
        {% assign sorted_portfolio = site.portfolio | sort: "order" %}
        {% for post in sorted_portfolio %}
          <a class="projects-carousel__card" href="{% if post.link %}{{ post.link }}{% else %}{{ base_path }}{{ post.url }}{% endif %}">
            {% if post.header.teaser %}
              <img class="projects-carousel__thumb" src="{{ post.header.teaser | prepend: '/images/' | prepend: base_path }}" alt="{{ post.title }}" loading="lazy" />
            {% endif %}
            <div class="projects-carousel__body">
              <div class="projects-carousel__title">{{ post.title }}</div>
              {% if post.excerpt %}
                <p class="projects-carousel__excerpt">{{ post.excerpt | strip_html }}</p>
              {% endif %}
            </div>
          </a>
        {% endfor %}
      </div>
    </div>
  </div>

</div>

<script defer src="{{ base_path }}/assets/js/projects-carousel.js?v={{ site.time | date: '%s' }}"></script>
