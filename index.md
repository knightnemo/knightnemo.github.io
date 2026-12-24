---
layout: homepage
---

## About Me

I'm currently a senior undergraduate student (from 2023 Fall) in [IIIS (Yao Class)](https://iiis.tsinghua.edu.cn/en/), [<img class="inline-logo" src="/assets/img/tsinghua.png" alt="">Tsinghua University](https://www.tsinghua.edu.cn/en/), pursuing a Bachelor's degree in Computer Science and Technology. 

Currently, I am serving as a research intern at [<img class="inline-logo" src="/assets/img/uw.svg" alt="">WEIRD Lab, University of Washington](https://weirdlab.cs.washington.edu/), under the supervision of [Prof. Abhishek Gupta](https://homes.cs.washington.edu/~abhgupta/). Prior to this, I was extremely fortunate to be advised by [Prof. Max Simchowitz](https://msimchowitz.github.io), where I spent an amazing summer at [<img class="inline-logo" src="/assets/img/cmu.png" alt="">CMU MLD](https://www.ml.cmu.edu). I am also deeply honored for the experience of working with [Prof. Hang Zhao](https://hangzhaomit.github.io/) and [Prof. Mingsheng Long](http://ise.thss.tsinghua.edu.cn/~mlong/).

<p style="margin-bottom: 0;"><b><i style="color: #043361!important;">I am currently seeking a PhD position starting in 2027 Fall</i></b>, and am happy to discuss potential research fit and collaboration opportunities.</p>
<details style="margin-top: 0;">
<summary style="margin-bottom: 0;">Some picture options: <em>( I'll try to keep this up to date)</em> </summary>
<link rel="stylesheet" href="./assets/css/simple-slider.css" style="margin-top: 0;">
<div class="simple-gallery" style="margin-top: 0;">
  <text style="text-align: left; margin-top: 0;">📷 Photos are taken within the past year.</text>
  <div style="height: 0.5em;"></div>
  <div class="gallery-container">
    <div class="gallery-item active">
      <img class="gallery-img" src="/assets/img/pic_with_yann.jpg">
      <div class="gallery-caption">Photo with <a href="http://yann.lecun.com/">Prof. Yann LeCun</a> @ AMI Mixup <br>(this will probably be here for a while) 😝</div>
    </div>
    <div class="gallery-item">
      <img class="gallery-img" src="/assets/img/iclr_poster.jpg">
      <div class="gallery-caption">Poster session at ICLR'26 🙌</div>
    </div>
    <div class="gallery-item">
      <img class="gallery-img" src="/assets/img/IMG_7629.JPG">
      <div class="gallery-caption">Giving a talk on my recent work (first from the right) 🗣️</div>
    </div>
    <div class="gallery-item">
      <img class="gallery-img" src="/assets/img/andy_worhol.jpg">
      <div class="gallery-caption">At the <a href="https://www.warhol.org/">Andy Worhol Museum</a> @ Pittsburgh 👨‍🎨</div>
    </div>
    <!--
    <div class="gallery-item">
      <img class="gallery-img" src="/assets/img/chillin.jpg">
      <div class="gallery-caption">Hanging out with friends (second from left) 🤣</div>
    </div>
    <div class="gallery-item">
      <img class="gallery-img" src="/assets/img/IMG_7631.JPG">
      <div class="gallery-caption">Cuddling my dog at home 🐕</div>
    </div>
    <div class="gallery-item">
      <img class="gallery-img" src="/assets/img/eating.jpg">
      <div class="gallery-caption">Eating 😋</div>
    </div>
    -->
    <div class="gallery-item">
      <img class="gallery-img" src="/assets/img/i_love_cali.png">
      <div class="gallery-caption">Golden Gate Bridge 🌉</div>
    </div>
    <div class="gallery-side-nav">
      <button class="gallery-btn prev" aria-label="Previous image">
        <svg viewBox="0 0 50 80" width="16" height="16" xml:space="preserve">
          <polyline fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" points="45,75 5,40 45,5"></polyline>
        </svg>
      </button>
      <button class="gallery-btn next" aria-label="Next image">
        <svg viewBox="0 0 50 80" width="16" height="16" xml:space="preserve">
          <polyline fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" points="5,5 45,40 5,75"></polyline>
        </svg>
      </button>
    </div>
  </div>
  <div class="gallery-nav">
    <div class="gallery-dots">
      <span class="gallery-dot active" data-index="0"></span>
      <span class="gallery-dot" data-index="1"></span>
      <span class="gallery-dot" data-index="2"></span>
      <span class="gallery-dot" data-index="3"></span>
      <span class="gallery-dot" data-index="4"></span>
    </div>
  </div>
</div>
<script src="./assets/js/simple-gallery.js"></script>
</details>


<div style="height: 0.5em;"></div>
<!-- 
<div style="background-color: #f5f5f5; padding: 15px; border-radius: 8px; margin: 10px 0; border-left: 4px solid #007acc;">
🎯 <b><em>I am currently actively looking for on-site RA opportunities (Feb. 2026- Sep. 2026) at US universities or research institutes, please contact me if interested!</em></b>
</div>
<div style="height: 0.5em;"></div>
-->

## Research Interests
My research aims to develop **foundation models with intrinsic understandings of the physical world** and **apply them to enable general-purpose decision-making**. My research focuses on:

- **World Models for Decision-Making:** I aim to build the next generation of predictive dynamics models and apply them to decision-making through model-based reinforcement learning, post-training policy models in world models, and test-time planning.<br>
  <span style="color: #777;">▸ <strong style="color: inherit;"><em>Related past work:</em></strong></span> [Vid2World](https://arxiv.org/abs/2505.14357), [NanoWM](https://arxiv.org/abs/2605.23993), and [TrajWorld](https://arxiv.org/abs/2502.01366).

- **Pretraining of Generalist Embodied Policies:** I hope to understand how we can build generalist policies that understand the world through pretraining, with a focus on data-centric and representation-centric approaches that leverage visual and dynamical priors.<br>
  <span style="color: #777;">▸ <strong style="color: inherit;"><em>Related past work:</em></strong></span> [OpenWAM](https://arxiv.org/abs/2609.07398), [OMG](https://arxiv.org/abs/2606.10340), [GroundingPI](https://arxiv.org/abs/2609.39601), and [WB-WAM](https://arxiv.org/abs/2609.34199).

- **Adaptation and Self-Improvement of Robot Policies:** I aspire to bake world understanding into policies through physical interaction, including DAgger, real-world RL, and simulation post-training. Besides learning from visual worlds (real, simulated, or learned), I am very intrigued by leveraging language-centric models for self-improvement in the physical world.<br>
  <span style="color: #777;">▸ <strong style="color: inherit;"><em>Related past work:</em></strong></span> [DS-GRPO](https://arxiv.org/abs/2612.30695), [uni-robot-agent](https://arxiv.org/abs/2611.01560), [FantasticML](https://arxiv.org/abs/2612.03329), [MLS-Bench](https://arxiv.org/abs/2605.08678), [HarnessEval-W](https://arxiv.org/abs/2608.16859), and [SURGE](https://arxiv.org/abs/2502.11167).

## News
- **[Dec. 2026]** 🎉 **3 papers** ([OpenWAM](https://openwam-official.github.io/), [GroundingPI](https://groundingpi.github.io/), [DS-GRPO](https://arxiv.org/abs/2612.30695)) accepted for **_ICLR 2027_**!
- **[Sep. 2026]** 📊 <b>[MLS-Bench](https://mls-bench.com/)</b>, our benchmark on <b>whether AI systems can build better AI</b>, is accepted to **_NeurIPS 2026 Evaluations & Datasets Track_** as an <b style="color:#e74d3c">Oral</b> paper <b style="color:#e74d3c">(15/3,757)</b>!
- **[Sep. 2026]** <b>[🤖 OpenWAM](https://openwam-official.github.io/)</b> is released! <a href='https://github.com/OpenWAM-Official/OpenWAM'> <img class='inline-badge' src='https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Frepos%2FOpenWAM-Official%2FOpenWAM&query=%24.stargazers_count&label=stars&logo=github&style=social&cacheSeconds=3600' alt='GitHub stars'/></a>
- **[Jun. 2026]** 🥇 Honored to receive **_Sensetime Scholarship_ (top 30 nationwide)**
- **[May. 2026]** <b>[🌎 Nano World Models](https://simchowitzlabpublic.github.io/nano-world-model/)</b> is released! <a href='https://github.com/simchowitzlabpublic/nano-world-model'> <img class='inline-badge' src='https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Frepos%2Fsimchowitzlabpublic%2Fnano-world-model&query=%24.stargazers_count&label=stars&logo=github&style=social&cacheSeconds=3600' alt='GitHub stars'/></a>
- **[Jan. 2026]** 🎥 First-authored Paper <b>[Vid2World](https://knightnemo.github.io/vid2world/)</b> is accepted by **_ICLR 2026_**!
- **[Nov. 2025]** 🏆 Honored to receive _**Comprehensive Excellence Award of Tsinghua**_.
- **[Nov. 2025]** <b>[🌍 Awesome World Models](https://github.com/knightnemo/Awesome-World-Models)</b> is released! <a href='https://github.com/knightnemo/Awesome-World-Models/stargazers'><img class='inline-badge' src='https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fapi.github.com%2Frepos%2Fknightnemo%2FAwesome-World-Models&query=%24.stargazers_count&label=stars&logo=github&style=social&cacheSeconds=3600' alt='GitHub stars'/></a>

<details class="older-news">
<summary>Older News</summary>
<ul>
<li><strong>[Aug. 2025]</strong> 🐋 <b><a href="https://arxiv.org/abs/2502.11167">SURGE</a></b> is accepted by <em><strong>EMNLP 2025 Main</strong></em>, with a <strong>top 0.3%</strong> meta score!</li>
<li><strong>[May. 2025]</strong> 🔥 I became a member of the <img src="/assets/img/spark.png" width="20" height="20" style="vertical-align: text-top; margin-right: 0px"> <span style="color: #FF8C00"><em><b>Sparking Program</b></em></span>, the most prestigious and selective academic organization for students at Tsinghua University <strong>(top 1%)</strong>.</li>
<li><strong>[May. 2025]</strong> 📈 <b><a href="https://arxiv.org/abs/2502.01366">TrajWorld</a></b> is accepted by <em><strong>ICML, 2025</strong></em>.</li>
<li><strong>[Jan. 2025]</strong> 📜 My <b><a href="https://knightnemo.github.io/blog/">personal blog website</a></b> is officially online!</li>
<li><strong>[Nov. 2024]</strong> 🏆 Honored to receive <em><strong>Comprehensive Excellence Award of Tsinghua</strong></em>.</li>
<li><strong>[Nov. 2024]</strong> 🏆 Glad to receive <em><strong>Outstanding Sports Scholarship of Tsinghua</strong></em>.</li>
</ul>
</details>

## Education

- **B.S. in Computer Science**, Tsinghua University, 2023-2027 (_expected_).\\
    [Institute for Interdisciplinary Information Sciences (Yao Class)](https://iiis.tsinghua.edu.cn/en/), [Tsinghua University](https://www.tsinghua.edu.cn/en/).\\
    **GPA:** 3.94/4.00, **Rank:** 9/91.\\
    **Selected Courses:** <code style="font-size: 0.85em; display: block; margin-left: 1.5em; margin-top: 0.5em; color: gray;">Natural Language Processing <span style="color: Maroon;">(A+)</span>, Algebra and Computation <span style="color: Maroon;">(A+, Top 1)</span>,<br> Fundamentals of Programming <span style="color: Maroon;">(A+)</span>, Multi-modal Machine Learning <span style="color: orange;">(A)</span>,<br> Deep Learning <span style="color: orange;">(A)</span>, Computer Vision <span style="color: orange;">(A)</span>, Introduction to Computer Systems <span style="color: orange;">(A)</span>.</code>
    <details><summary>More Selected Courses:</summary> <code style="font-size: 0.85em; display: block; margin-left: 1.5em; margin-top: 0em; color: gray;">Student Research Training <span style="color: Maroon;">(A+)</span>, AI+X Accelerated Computation <span style="color: orange;">(A)</span>,<br>Intelligent Systems and Robotics <span style="color: orange;">(A)</span>, Introduction to Computer Science <span style="color: orange;">(A)</span>, <br>Discrete Mathematics II <span style="color: orange;">(A)</span>, Fundamentals of Computer Science <span style="color: orange;">(A)</span>, <br>Advanced Topics in Linear Algebra <span style="color: orange;">(A)</span>, Calculus-A II <span style="color: orange;">(A)</span>, Physics I <span style="color: orange;">(A)</span>.</code></details>

{% include_relative _includes/publications.md %}
{% include_relative _includes/projects.md %}
{% include_relative _includes/experience.md %}

<!-- {% include_relative _includes/services.md %} -->

## Honors & Awards 
- **[2026]** **Sensetime Scholarship** (top 30 undergraduates nationwide)
- **[2026]** **Yao Award Bronze Medal** 🥉 (awarded to top 5% Yao Class students)
- **[2025]** **Comprehensive Excellence Award** of Tsinghua University
- **[2025]** **Spark Scientific and Technological Innovation Fellowship** (top 1%, 30/3000+)
- **[2024]** **Outstanding Sports Scholarship** of Tsinghua University
- **[2024]** **Comprehensive Excellence Award** of Tsinghua University

## Professional Services
### Teaching Assistant

- **Introduction to Artificial Intelligence, Spring 2025.**<em> Instructor: Prof. [Mingsheng Long](http://ise.thss.tsinghua.edu.cn/~mlong/).</em>

### Reviewer
- **Conferences:** RSS 2027, ICRA 2027, ICLR 2027, NeurIPS 2026, CoRL 2026.
- **Journals:** T-RL.

<!--- - **Workshops:** [ICLR 2025 @ World Models](https://sites.google.com/view/worldmodel-iclr2025/), [NeurIPS 2025 @ EWM](https://embodied-world-models.github.io), [ICLR 2026 @ World Models](https://sites.google.com/view/iclr-2026-workshop-world-model/home), [RSS 2026 @ Diff4RL](https://rss2026-diffusion-robot-learning.github.io/), [RSS 2026 @ WCBM](https://wcbm-workshop.github.io/). --->

## Language
- **TOEFL**: Total Score **117/120** (On First Trial, Speaking 30/30).
- **CET-4**: 688/710, **CET-6**: 685/710.

## Miscs
- I love playing the piano and singing songs. I'm a member of [Tsinghua University Chorus](https://www.arts.tsinghua.edu.cn/info/1084/1493.htm). I can also play the chinese flute quite well.
- I'm also really into sports, especially basketball and running. I'm a member of the IIIS basketball team and a huge fan of the [Golden State Warriors](https://www.nba.com/warriors/).
- I love animals (especially dogs). My parents and I raised three lovely Poodles.
- In high school, I was quite into Physics & Chemistry, and participated in [Olympiad in Physics](http://cpho.pku.edu.cn) and [Olympiad in Chemistry](https://www.chemsoc.org.cn).
- I am also a tech blogger, here's a link to [my blog website](https://knightnemo.github.io/blog/).
