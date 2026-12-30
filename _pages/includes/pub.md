<style>
  .paper-topics {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 8px;
    margin-bottom: 4px;
  }

  .paper-topic {
    display: inline-flex;
    align-items: center;
    padding: 3px 10px;
    border: 1px solid #3182ce;
    border-radius: 7px;
    background-color: #ebf8ff;
    color: #2b6cb0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
    white-space: nowrap;
  }

  
  .paper-badge {
    display: inline-block;
    padding: 4px 10px;
    color: #8a6200;
    background-color: #fff4c2;
    border: 1px solid #f1d675;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
    text-decoration: none !important;
    transition: all 0.2s ease;
  }

  .paper-badge:hover {
    color: #704f00;
    background-color: #ffe99a;
    border-color: #e5c34f;
    text-decoration: none !important;
    transform: translateY(-1px);
  }

 /* ===== 链接按钮基础样式 ===== */
  .btn-link {
      display: inline-block;
      padding: 2px 9px;
      margin-right: 2px;
      font-size: 0.85em;
      font-weight: 600;
      letter-spacing: 0.02em;
      line-height: 1.55;
      border-radius: 4px;
      border-bottom: 0 !important;
      text-decoration: none !important;
      transition: filter 0.15s ease;
  }

  .btn-link:hover,
  .btn-link:focus {
      border-bottom: 0 !important;
      text-decoration: none !important;
      filter: brightness(0.94);        /* hover 时轻微变暗 */
  }

  /* 关键：抵消 minimal-mistakes 主题给正文链接加的下划线/阴影 */
  .page__content .btn-link,
  .page__content .btn-link:hover,
  .page__content .btn-link:focus,
  .paper-box .btn-link,
  .paper-box .btn-link:hover,
  .paper-box .btn-link:focus {
      border-bottom: 0 !important;
      box-shadow: none !important;
      text-decoration: none !important;
  }

  /* ===== 各类型按钮配色（底色 + 文字色）===== */
  .btn-paper, .btn-paper:hover { background: #E8F0FE; color: #1A73E8; }
  .btn-code,  .btn-code:hover  { background: #E8EAED; color: #3C4043; }
  .btn-home,  .btn-home:hover  { background: #EDE7F6; color: #7B61C9; }
  .btn-hf,    .btn-hf:hover    { background: #FEEFE3; color: #B06000; }
  .btn-ms,    .btn-ms:hover    { background: #F0EDFF; color: #624AFF; }
  .btn-bib,   .btn-bib:hover   { background: #E8EAF6; color: #3F51B5; cursor: pointer; }

  .model-release-label {
      background: #E6F4F1;
      color: #0F766E;
      margin-right: 6px;
      white-space: nowrap;
  }

  .model-release-label:hover {
      filter: none;
  }

  /* ===== 按钮内嵌图标（HF logo）===== */
  .btn-link img {
      height: 1.05em;
      width: auto;
      vertical-align: -0.15em;
      margin-right: 4px;
      box-shadow: none;
  }

  .btn-link img:only-child {
      margin-right: 0;                 /* 图标后没文字时不留空隙 */
  }

  .btn-paper img,
  .btn-code img,
  .btn-home img,
  .btn-bib img {
      margin-right: 4px;
  }

  /* BIB 悬停弹窗 */
  .bib-tooltip {
      position: absolute;
      z-index: 1000;
      display: none;
      max-width: 520px;
      padding: 10px 14px;
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 6px;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
      font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
      font-size: 0.78em;
      line-height: 1.5;
      color: #333;
      white-space: pre-wrap;
      pointer-events: none;
  }

  .news-scroll {
    max-height: 262px;      /* 盒子高度，超出部分滚动 */
    overflow-y: auto;
    padding: 10px 16px;
    border: 1px solid #eaeaea;
    border-radius: 12px;
    background: #f9f9f9;
    box-shadow: 0 6px 14px rgba(0,0,0,0.04);
    scrollbar-width: thin;  /* Firefox 适配 */
  }

  .news-scroll .btn-link {
    padding: 1px 6px;
    margin-right: 1px;
  }

  .pub-subsection-title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    border-left: 4px solid #4285F4;
    padding-left: 12px;
    margin: 1.4em 0 1em;
    color: #333;
    font-size: 1.25em;
    font-weight: 700;
    line-height: 1.3;
  }

  .pub-subsection-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 1.6em;
    padding: 1px 8px;
    border-radius: 999px;
    background: #E8F0FE;
    color: #1A73E8;
    font-size: 0.78em;
    font-weight: 700;
    line-height: 1.4;
  }

  .pub-venue-summary {
    display: inline-flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    margin-left: 2px;
  }

  .pub-venue-tag {
    display: inline-flex;
    align-items: center;
    padding: 1px 8px;
    border-radius: 6px;
    background: #FEF2F2;
    border: 1px solid #FECACA;
    color: #B91C1C;
    font-size: 0.68em;
    font-weight: 600;
    line-height: 1.5;
    letter-spacing: 0.01em;
  }

  /* ===== 论文配图悬停放大预览 ===== */
  .pub-zoom-overlay {
    position: fixed;
    inset: 0;
    z-index: 3000;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.18s ease;
  }

  .pub-zoom-overlay.is-visible {
    opacity: 1;
  }

  .pub-zoom-overlay::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(15, 18, 30, 0.45);
    backdrop-filter: blur(2px);
  }

  .pub-zoom-overlay img {
    position: relative;
    width: 62vw;
    max-width: 1450px;
    max-height: 90vh;
    height: auto;
    object-fit: contain;
    border-radius: 12px;
    background: #fff;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.38);
    transform: scale(0.96);
    transition: transform 0.18s ease;
  }

  .pub-zoom-overlay.is-visible img {
    transform: scale(1);
  }

  .paper-box-image img.is-zoom-source {
    cursor: zoom-in;
  }

  @media (hover: none), (prefers-reduced-motion: reduce) {
    .pub-zoom-overlay {
      display: none;
    }
  }

  /* ===== Publications 分组滚动框（对齐 News 浅灰背景与圆角阴影样式）===== */
  .pub-scroll {
    position: relative;
    max-height: 645px;
    overflow-y: auto;
    padding: 4px 18px;
    margin-bottom: 1.5em;
    border: 1px solid #eaeaea;
    border-radius: 12px;
    background: #f9f9f9;
    box-shadow: 0 6px 14px rgba(0, 0, 0, 0.04);
    scrollbar-width: thin;
  }

  .pub-scroll .paper-box-image > div {
    position: relative;
  }

  .pub-scroll::-webkit-scrollbar {
    width: 8px;
  }

  .pub-scroll::-webkit-scrollbar-thumb {
    background: #ddd;
    border-radius: 4px;
  }

  .pub-scroll::-webkit-scrollbar-thumb:hover {
    background: #c4c4c4;
  }

  .pub-scroll .paper-box {
    padding: 1.4em 0;
    border-bottom-color: #e8e8e8;
  }

  .pub-scroll .paper-box:first-child {
    padding-top: 1.1em;
  }

  .pub-scroll .paper-box:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    .pub-scroll {
      max-height: 520px;
      padding: 4px 14px;
    }
  }
  </style>

# 🔥 News

<div class="news-scroll" markdown="1">
  - **2026.12:**  🚀  [**Ling-3.3-Flash**](https://x.com/AntLingAGI/status/2136548667024883920) is released! So proud to have contributed to it! [<img src="images/icon/WeChat.png" alt=""> Blog](https://mp.weixin.qq.com/s/aA8IrPQJvi0AFmjTZ4uwCw){:.btn-link .btn-blog} [<img src="images/icon/x.svg" alt="">](https://x.com/AntLingAGI/status/2136548667024883920){:.btn-link .btn-x} [<img src='images/icon/huggingface.svg' alt=""> HF](https://huggingface.co/inclusionAI/Ling-3.3-flash){:.btn-link .btn-hf} [<img src='images/icon/modelscope.svg' alt=""> MS](https://modelscope.cn/models/inclusionAI/Ling-3.3-flash){:.btn-link .btn-ms}
  - **2026.12:**  🎉  One paper has been accepted by **<span style="color:red">ICLR 2027</span>**! See you in San Francisco 🇺🇸! [CreativeBench2.0](https://openreview.net/forum?id=l9Zt4H8wXT){:.btn-link .btn-paper}
  - **2026.12:**  🎉  Five papers have been accepted by **<span style="color:red">AAAI 2027</span>**! See you in Montreal 🇨🇦! [MAPD](https://arxiv.org/abs/2607.24280){:.btn-link .btn-paper} [General365](https://general365.github.io/){:.btn-link .btn-paper} [CRPO](https://arxiv.org/abs/2607.28026){:.btn-link .btn-paper} [DecoEvo](https://arxiv.org/abs/2607.25675){:.btn-link .btn-paper} [PReM](https://arxiv.org/abs/2607.14327){:.btn-link .btn-paper}
  - **2026.11:**  🥂  Invited to AntGroup **<span style="color:red">Ant-Star</span>** Academic Open Day! [<img src="images/icon/WeChat.png" alt=""> Blog](https://mp.weixin.qq.com/s/mb67NROUDAmB0QtQtRm80A){:.btn-link .btn-blog}
  - **2026.11:**  🚀  [**Ling-3.2-Air**](https://x.com/AntLingAGI/status/2124891223597240338) (124B-A5B, multimodal) is released! So proud to have contributed to it! [<img src="images/icon/WeChat.png" alt=""> Blog](https://mp.weixin.qq.com/s/7-Dnhz1ouC6ans0znH154g){:.btn-link .btn-blog} [<img src="images/icon/x.svg" alt="">](https://x.com/AntLingAGI/status/2124891223597240338){:.btn-link .btn-x} [<img src='images/icon/huggingface.svg' alt=""> HF](https://huggingface.co/inclusionAI/Ling-3.2-air){:.btn-link .btn-hf} [<img src='images/icon/modelscope.svg' alt=""> MS](https://modelscope.cn/models/inclusionAI/Ling-3.2-air){:.btn-link .btn-ms}
  - **2026.11:**  🚀  [**Ling-3.2-Flash**](https://x.com/AntLingAGI/status/2118428246664761379) (560B-A25B, multimodal) is released! So proud to have contributed to it! [<img src="images/icon/WeChat.png" alt=""> Blog](https://mp.weixin.qq.com/s/k1AUP6MNS0zqtcc92idrcg){:.btn-link .btn-blog} [<img src="images/icon/x.svg" alt="">](https://x.com/AntLingAGI/status/2118428246664761379){:.btn-link .btn-x} [<img src='images/icon/huggingface.svg' alt=""> HF](https://huggingface.co/inclusionAI/Ling-3.2-flash){:.btn-link .btn-hf} [<img src='images/icon/modelscope.svg' alt=""> MS](https://modelscope.cn/models/inclusionAI/Ling-3.2-flash){:.btn-link .btn-ms}
  - **2026.10:**  🚀  [**Ling-3.1-Flash**](https://x.com/AntLingAGI/status/2110390124743970952) (560B-A25B) is released! So proud to have contributed to it! [<img src="images/icon/WeChat.png" alt=""> Blog](https://mp.weixin.qq.com/s/TX7sgK4Fe6951UJ2qWjCug){:.btn-link .btn-blog} [<img src="images/icon/x.svg" alt="">](https://x.com/AntLingAGI/status/2110390124743970952){:.btn-link .btn-x} [<img src='images/icon/huggingface.svg' alt=""> HF](https://huggingface.co/inclusionAI/Ling-3.1-flash){:.btn-link .btn-hf} [<img src='images/icon/modelscope.svg' alt=""> MS](https://modelscope.cn/models/inclusionAI/Ling-3.1-flash){:.btn-link .btn-ms}
  - **2026.09:**  🥂  Invited to Bilibili **<span style="color:red">"B-UP" Talent Program</span>** Networking Event!
  - **2026.09:**  🌟  Joined the [**Ling Foundation LLM Team**](https://www.ant-ling.com/zh/) at 🐜 [**AntGroup**](https://www.antgroup.com/) as a Research Intern through the [**<span style="color:red">Ant-Star Plan-A Program</span>**](https://talent.antgroup.com/ant-star)!
  - **2026.08:**  🎉  One paper has been accepted by **ICONIP 2026**! See you in Sydney 🇦🇺! [DRG-MAPPO](https://arxiv.org/abs/2609.11155){:.btn-link .btn-paper}
  - **2026.07:**  ✈️  I was honored to be invited to participate in the **<span style="color:red">Qingyun|UBIQuent|Apex Intelligence Talent Dinner</span>** at ICML 2026!
  - **2026.05:**  ✈️  I was honored to be invited to participate in the **"AI Talent Corner"** at VALSE 2026!
  - **2026.04:**  🧩  We released [**General365**](https://general365.github.io/), advancing LLM reasoning beyond domain-specific tasks toward general real-world scenarios.
  - **2026.04:**  🎉  One paper has been accepted by **<span style="color:red">ACL 2026</span>**! See you in San Diego 🇺🇸! [AMO-Bench](https://amo-bench.github.io/){:.btn-link .btn-paper}
  - **2026.03:**  🎉  One paper has been accepted by **IJCNN 2026**! See you in Maastricht 🇳🇱! [ACE-MAPPO](https://arxiv.org/abs/2605.25091v1){:.btn-link .btn-paper}
  - **2026.03:**  🥂  I was honored to be invited to participate in the **<span style="color:red">Tencent QingYun Talent Program</span>**! “Stars of the Future”
  - **2025.06:**  🎉  I received my B.E. degree from Sichuan Agricultural University (SICAU), awarded the Outstanding Graduate and Outstanding Thesis Award, ranking <strong style="color: red;">1<sup>st</sup>/198</strong> in overall GPA for three years (2022-2025) !  🌟🌟[<img src="images/icon/WeChat.png" alt=""> Student Spotlight](https://mp.weixin.qq.com/s/M3Csv3M7xnbveIlspLem6w){:.btn-link .btn-blog}🌟🌟
</div>









# 💻 Internship Experience

- **2026.09 – Present｜ <img src="../images/icon/antgroup-full.svg" alt="icon" style="height:30px; vertical-align:middle;">   AntGroup, <img src="../images/icon/ling.svg" alt="icon" style="height:25px; vertical-align:middle;"> Ling Foundation LLM Team. <span style="color:red">(Ant-Star Plan-A Program)</span>**
  - I work on enhancing the agentic search capability of Ling series models, improving performance on benchmarks such as [**Draco**](https://arxiv.org/pdf/2602.11685) and [**WideSearch**](https://arxiv.org/pdf/2508.07999) through data synthesis and distillation, supervised fine-tuning, and agentic RL.
  - <a href="https://huggingface.co/inclusionAI" class="btn-link model-release-label">🚀 Model Releases</a> [**Ling-3.3-Flash**](https://huggingface.co/inclusionAI/Ling-3.3-flash), [**Ling-3.2-Flash**](https://huggingface.co/inclusionAI/Ling-3.2-flash)/[**Air**](https://huggingface.co/inclusionAI/Ling-3.2-air), [**Ling-3.1-Flash-1019**](https://huggingface.co/inclusionAI/Ling-3.1-flash-1019), [**Ling-3.1-Flash**](https://huggingface.co/inclusionAI/Ling-3.1-flash).
  - Mentor: [**YangYang Hou**](https://scholar.google.com.hk/citations?hl=en&user=jhvR-JIAAAAJ), [**XingYu Lu**](https://scholar.google.com.hk/citations?hl=en&user=Dq9kHGwAAAAJ).


- **2026.04 – 2026.08｜ <img src="../images/ali.svg" alt="icon" style="height:18px; vertical-align:middle;">    Alibaba, <img src="../images/qwen.svg" alt="icon" style="height:25px; vertical-align:middle;"> Qwen Business Unit, MOS Lab.**
  - I worked on search agents and LLM post-training, developing [**MAPD**](https://arxiv.org/pdf/2607.24280) for on-policy multi-agent distillation, [**DecoEvo**](https://arxiv.org/pdf/2607.25675) for co-evolution of solver and rubric-generator skills, and HarnessOpt for long-horizon harness self-improvement.
  - Mentor: [**Bowen Zhang**](https://scholar.google.com.hk/citations?user=YLVZ7xUAAAAJ&hl=en), [**Yuan Shen**](https://openreview.net/profile?id=~Yuan_Shen10).

- **2025.09 – 2026.04｜ <img src="../images/meituan.png" alt="icon" style="height:20px; vertical-align:middle;">    Meituan, <img src="../images/longcat.svg" alt="icon" style="height:25px; vertical-align:middle;"> LongCat Foundation LLM Team.**
  - I worked on mathematical and general reasoning of LLMs, building [**AMO-Bench**](https://aclanthology.org/2026.findings-acl.101.pdf) and [**General365**](https://arxiv.org/pdf/2604.11778) for benchmarking. I also developed [**CRPO**](https://arxiv.org/pdf/2607.28026) and [**PCSD**](https://arxiv.org/pdf/2608.01837) for agentic RL via contrastive optimization and self-distillation, and [**ClawTrack**](https://arxiv.org/pdf/2607.28037) for trace-level agent evaluation.
  - <a href="https://huggingface.co/meituan-longcat" class="btn-link model-release-label">🚀 Model Releases</a> [**LongCat-Flash-Thinking-2601**](https://huggingface.co/meituan-longcat/LongCat-Flash-Thinking-2601), [**LongCat-Flash-Prover**](https://huggingface.co/meituan-longcat/LongCat-Flash-Prover).
  - Mentor: [**Shengnan An**](https://scholar.google.com.hk/citations?hl=en-CN&user=oPiRHWMAAAAJ), [**Xuezhi Cao**](https://scholar.google.com.hk/citations?hl=en&user=lqXw00MAAAAJ), [**Xunliang Cai**](https://scholar.google.com/citations?hl=zh-EN&user=ZEAfy1QAAAAJ).
 

- **2025.07 - 2025.09｜ <img src="../images/baidu.png" alt="icon" style="height:20px; vertical-align:middle;">    Baidu, <img src="../images/wenxin.svg" alt="icon" style="height:25px; vertical-align:middle;"> ERNIE Foundation LLM Team.**
  - I worked on post-training data engineering and multimodal evaluation for foundation models.
  - Mentor: Dr.Xin Wang.

<!--

- **2025.03 - 2025.05｜ <img src="../images/x-humanoid.svg" alt="icon" style="height:25px; vertical-align:middle;">  X-Humanoid (Beijing Innovation Center of Humanoid Robotics), Large Model Department.**
  - Research Intern on Embodied Agent for Real-world Interaction.
  - Mentor: Dr.Xiaoyi Chen.
 
-->







# 📝 Publications 

<h2 id="accepted-papers" class="pub-subsection-title">Accepted Papers <span class="pub-subsection-count">9</span><span class="pub-venue-summary"><span class="pub-venue-tag">AAAI×5</span><span class="pub-venue-tag">ACL×1</span><span class="pub-venue-tag">ICLR×1</span></span></h2>

<div class="pub-scroll">
<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        AAAI 2027 (CCF-A)
      </div>
      <a href="https://arxiv.org/abs/2607.24280"><img src='images/MAPD.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/qwen.svg" alt="icon" style="height:22px; vertical-align:middle;"> From Proprietary to Open-Source: Bridging the Distribution Gap via Multi-Agent Protocol Distillation in Agentic Search.**  
  
  🧑‍💻 <ins>**Junlin Liu**</ins>, Chunji Lv, Jiangwang Chen, Zixin Song, Shuaiyu Zhou, Xingjian Wu, Kailin Jiang, <br>Jinyang Wu, Bohan yu, Chenxi Zhou, Xiao Yang, Da Zhu, Guanjun Jiang.
  <br>
  🏛️ **<span style="color: rgb(165, 28, 48);">The 41st Annual AAAI Conference on Artificial Intelligence, 2027.</span>**
   <div class="paper-topics">
    <span class="paper-topic"><b>CCF-A</b></span>
    <span class="paper-topic">Agentic Search</span>
    <span class="paper-topic">On-Policy Self-Distillation</span>
  </div>
  
[<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2607.24280){:.btn-link .btn-paper}
[<img src='images/icon/huggingface.svg' alt=""> HF](https://huggingface.co/papers/2607.24280){:.btn-link .btn-hf}
<a href="#" class="btn-link btn-bib" data-bib-key="liu2026proprietary"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2607.24280.json)](https://arxiv.org/abs/2607.24280)
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        ACL 2026 (CCF-A)
      </div>
      <a href="https://amo-bench.github.io/"><img src='images/paper_overview/AMO-Bench.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/longcat.svg" alt="icon" style="height:25px; vertical-align:middle;"> AMO-Bench: Large Language Models Still Struggle in High School Math Competitions.**  
  
  🧑‍💻 <ins>**Junlin Liu**</ins>, Shengnan An, Shuang Zhou, Dan Ma, Yehao Lin, Xinxuan Lv, Xuanlin Wang, Xiaoyu Li, Ziwen Wang, Xuezhi Cao, Xunliang Cai.
  <br>
  🏛️ **<span style="color: rgb(165, 28, 48);">The 64th Annual Meeting of the Association for Computational Linguistics, 2026.</span>**
  <div class="paper-topics">
    <span class="paper-topic"><b>CCF-A</b></span>
    <span class="paper-topic">Mathematical Reasoning</span>
    <span class="paper-topic">LLM Evaluation</span>
  </div>

  [<img src="images/icon/paper.svg" alt=""> Paper](https://aclanthology.org/2026.findings-acl.101/){:.btn-link .btn-paper}
  [<img src="images/icon/github.svg" alt=""> Code](https://github.com/meituan-longcat/AMO-Bench){:.btn-link .btn-code}
  [<img src="images/icon/link.svg" alt=""> ProjectPage](https://amo-bench.github.io/){:.btn-link .btn-home}
  [<img src='images/icon/huggingface.svg' alt=""> HF](https://huggingface.co/datasets/meituan-longcat/AMO-Bench){:.btn-link .btn-hf}
  <a href="#" class="btn-link btn-bib" data-bib-key="liu2026amo"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Stars](https://img.shields.io/github/stars/meituan-longcat/AMO-Bench?style=flat&label=Stars)](https://github.com/meituan-longcat/AMO-Bench)
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2510.26768.json)](https://arxiv.org/abs/2510.26768)
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        AAAI 2027 (CCF-A)
      </div>
      <a href="https://general365.github.io/"><img src='images/General365.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/longcat.svg" alt="icon" style="height:25px; vertical-align:middle;"> General365: Benchmarking General Reasoning in LLMs Across Diverse and Challenging Tasks.**  
  
  🧑‍💻 <ins>**Junlin Liu**</ins>, Shengnan An, Shuang Zhou, Dan Ma, Shixiong Luo, Ying Xie, Yuan Zhang, Wenling Yuan, Yifan Zhou, Xiaoyu Li, Ziwen Wang, Xuezhi Cao, Xunliang Cai.
  <br>
  🏛️ **<span style="color: rgb(165, 28, 48);">The 41st Annual AAAI Conference on Artificial Intelligence, 2027.</span>**
  <div class="paper-topics">
    <span class="paper-topic"><b>CCF-A</b></span>
    <span class="paper-topic">General Reasoning</span>
    <span class="paper-topic">LLM Evaluation</span>
  </div>
  
[<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2604.11778){:.btn-link .btn-paper}
[<img src="images/icon/github.svg" alt=""> Code](https://github.com/meituan-longcat/General365){:.btn-link .btn-code}
[<img src="images/icon/link.svg" alt=""> ProjectPage](https://general365.github.io/){:.btn-link .btn-home}
[<img src='images/icon/huggingface.svg' alt=""> HF](https://huggingface.co/datasets/meituan-longcat/General365_Public){:.btn-link .btn-hf}
<a href="#" class="btn-link btn-bib" data-bib-key="liu2026general365"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Stars](https://img.shields.io/github/stars/meituan-longcat/General365?style=flat&label=Stars)](https://github.com/meituan-longcat/General365)
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2604.11778.json)](https://arxiv.org/abs/2604.11778)
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        AAAI 2027 (CCF-A)
      </div>
      <a href="https://arxiv.org/abs/2607.28026"><img src='images/CRPO.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/longcat.svg" alt="icon" style="height:25px; vertical-align:middle;"> Contrastive Reinforced Policy Optimization via Privileged Self-Distillation.**  
  
  🧑‍💻 Xingjian Wu*, <ins>**Junlin Liu***</ins>, Xingchen Liu, Xuhang Zhu, Jianing Wang, Linsen Guo, Xiaoyu Li, <br>Xuezhi Cao, Xunliang Cai.
  <br>
  🏛️ **<span style="color: rgb(165, 28, 48);">The 41st Annual AAAI Conference on Artificial Intelligence, 2027.</span>**
  <div class="paper-topics">
    <span class="paper-topic"><b>CCF-A</b></span>
    <span class="paper-topic">Agentic RL</span>
    <span class="paper-topic">On-Policy Self-Distillation</span>
    <span class="paper-topic">Contrastive Policy Optimization</span>
  </div>
[<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2607.28026){:.btn-link .btn-paper}
[<img src="images/icon/github.svg" alt=""> Code](https://github.com/ccloud0525/CRPO){:.btn-link .btn-code}
<a href="#" class="btn-link btn-bib" data-bib-key="wu2026contrastive"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Stars](https://img.shields.io/github/stars/ccloud0525/CRPO?style=flat&label=Stars)](https://github.com/ccloud0525/CRPO)
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2607.28026.json)](https://arxiv.org/abs/2607.28026)
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        AAAI 2027 (CCF-A)
      </div>
      <a href="https://arxiv.org/abs/2607.25675"><img src='images/paper_overview/Decoevo.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/qwen.svg" alt="icon" style="height:22px; vertical-align:middle;"> DecoEvo: Score-Decoupled Co-Evolution of Solver and Rubric-Generator Skills in Text Space.**  
  
  🧑‍💻 Jiangwang Chen\*, Zixin Song\*, <ins>**Junlin Liu**\*</ins>, Shuaiyu Zhou, Haiyan Wu, Haihan Shi, Chenxi Zhou, Hanqing Li, Xiao Yang, Da Zhu, Guanjun Jiang.
  <br>
  🏛️ **<span style="color: rgb(165, 28, 48);">The 41st Annual AAAI Conference on Artificial Intelligence, 2027.</span>**
  <div class="paper-topics">
    <span class="paper-topic"><b>CCF-A</b></span>
    <span class="paper-topic">LLM Agents</span>
    <span class="paper-topic">Self-Evolving Agent</span>
    <span class="paper-topic">Skill and Rubric Learning</span>
  </div>

[<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2607.25675){:.btn-link .btn-paper}
[<img src='images/icon/huggingface.svg' alt=""> HF](https://huggingface.co/papers/2607.25675){:.btn-link .btn-hf}
<a href="#" class="btn-link btn-bib" data-bib-key="chen2026decoevo"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2607.25675.json)](https://arxiv.org/abs/2607.25675)
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        AAAI 2027 (CCF-A)
      </div>
      <a href="https://arxiv.org/abs/2607.14327"><img src='images/PReM.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/alibaba.svg" alt="icon" style="height:30px; vertical-align:middle;"> PReM: Learning What to Preserve and When to Refresh for Context Compression.**  
  
  🧑‍💻 Bohan Yu*, Lei Shen*, Chenxi Zhou, Chen Han, <ins>**Junlin Liu**</ins>, Wenbo Su, Yu Cheng, Bo Zheng.
  <br>
  🏛️ **<span style="color: rgb(165, 28, 48);">The 41st Annual AAAI Conference on Artificial Intelligence, 2027.</span>**
  <div class="paper-topics">
    <span class="paper-topic"><b>CCF-A</b></span>
    <span class="paper-topic">Long-Context LLM</span>
    <span class="paper-topic">Context Compression</span>
    <span class="paper-topic">LLM Memory</span>
  </div>
[<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2607.14327){:.btn-link .btn-paper}
[<img src="images/icon/github.svg" alt=""> Code](){:.btn-link .btn-code}
<a href="#" class="btn-link btn-bib" data-bib-key="yu2026prem"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2607.14327.json)](https://arxiv.org/abs/2607.14327)
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        ICLR 2027 (CCF-A)
      </div>
      <a href="https://openreview.net/forum?id=l9Zt4H8wXT"><img src='images/paper_overview/CreativeBench.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/longcat.svg" alt="icon" style="height:25px; vertical-align:middle;"> CreativeBench2.0: Benchmarking Creative Method Discovery and Foresight Toward Recursive Self-Improvement.**  
  
  🧑‍💻 Zihan Wang, Chenxu Zhang, Linji Hao, Zhengzhou Cai, Jinyang Wu, Zhiyuan Yao, Zhengxi Lu, Chengcheng Han, Yueqing Sun, Huichi Zhou, <ins>**Junlin Liu**</ins>, Xierui SONG, Yujiu Yang.
  <br>
  🏛️ **<span style="color: rgb(165, 28, 48);">The 15th International Conference on Learning Representations, 2027.</span>**
  <div class="paper-topics">
    <span class="paper-topic"><b>CCF-A</b></span>
    <span class="paper-topic">Agent Evaluation</span>
    <span class="paper-topic">Recursive Self-Improvement</span>
    <span class="paper-topic">Real-World Interaction</span>
  </div>
[<img src="images/icon/paper.svg" alt=""> Paper](https://openreview.net/forum?id=l9Zt4H8wXT){:.btn-link .btn-paper}
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        ICONIP 2026
      </div>
      <a href="https://arxiv.org/abs/2609.11155"><img src='images/DRG-MAPPO.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/ucas.svg" alt="icon" style="height:25px; vertical-align:middle;"> DRG-MAPPO: Hierarchical Dynamic Role-Graph Multi-Agent Reinforcement Learning for Cooperative Air Combat.**  
  
  🧑‍💻 <ins>**Junlin Liu**</ins>, Yang Gao, Chengwei Li, Hui Chang, Xinchen Zhang, Zhijun Zhao, Hao Zhao.
  <br>
  🏛️ **<span style="color: rgb(165, 28, 48);">International Conference on Neural Information Processing, 2026. (Oral)</span>**
  <div class="paper-topics">
    <span class="paper-topic">Reinforcement Learning</span>
    <span class="paper-topic">Multi-Agent System</span>
    <span class="paper-topic">Agent Collaboration and Game</span>
  </div>
  [<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2609.11155){:.btn-link .btn-paper}
  [<img src='images/icon/huggingface.svg' alt=""> HF](https://huggingface.co/papers/2609.11155){:.btn-link .btn-hf}
  <a href="#" class="btn-link btn-bib" data-bib-key="liu2026drg"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        IJCNN 2026
      </div>
      <a href="https://arxiv.org/abs/2605.25091"><img src='images/ACE-MAPPO.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/ucas.svg" alt="icon" style="height:25px; vertical-align:middle;"> Evolutionary Enhanced Multi-Agent Reinforcement Learning for Cooperative Air Combat.**  
  🧑‍💻 Chengwei Li*, <ins>**Junlin Liu***</ins>, Yang Gao, Hui Chang, Xinchen Zhang, Hao Zhao.
  <br>
  🏛️ **<span style="color: rgb(165, 28, 48);">International Joint Conference on Neural Networks, 2026.</span>**
  <div class="paper-topics">
    <span class="paper-topic">Reinforcement Learning</span>
    <span class="paper-topic">Multi-Agent System</span>
    <span class="paper-topic">Agent Collaboration and Game</span>
  </div>
  [<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2605.25091){:.btn-link .btn-paper}
  <a href="#" class="btn-link btn-bib" data-bib-key="li2026evolutionary"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
  </div>
</div>
</div>



<h2 id="preprints" class="pub-subsection-title">Preprints <span class="pub-subsection-count">11</span></h2>

<div class="pub-scroll">
<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        Preprint
      </div>
      <img src='images/paper_overview/HarnessOpt.png' alt="sym" width="100%">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/qwen.svg" alt="icon" style="height:25px; vertical-align:middle;"> HarnessOpt: Long-Horizon Harness Self-Improvement via Accumulated Optimizer State.**  
  
  🧑‍💻 Shuaiyu Zhou\*, Jiaying Zhang\*, <ins>**Junlin Liu**\*</ins>, Jiangwang Chen, Zixin Song, Haiyan Wu, Hanqing Li, Jinzhou Song, Xiao Yang, Da Zhu, Guanjun Jiang.
  <br>
  <div class="paper-topics">
    <span class="paper-topic">LLM Agents</span>
    <span class="paper-topic">Self-Evolving Agent</span>
    <span class="paper-topic">Harness Engineering</span>
  </div>
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        Preprint
      </div>
      <a href="https://arxiv.org/abs/2607.25675"><img src='images/paper_overview/Onepred.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/qwen.svg" alt="icon" style="height:22px; vertical-align:middle;"> OnePred: Next-Query Prediction via Recursive Intent Memory in Multi-Turn Conversations.**  
  
  🧑‍💻 Jiangwang Chen\*, Bowen Zhang\*, Zixin Song\*, Jiazheng Kang, <ins>**Junlin Liu**</ins>, Xiao Yang, Da Zhu, Guanjun Jiang.
  <br>
  <div class="paper-topics">
    <span class="paper-topic">Agent Memory</span>
    <span class="paper-topic">Next-Query Prediction</span>
  </div>

[<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2605.23668){:.btn-link .btn-paper}
[<img src="images/icon/github.svg" alt=""> Code](https://github.com/ZBWpro/OnePred){:.btn-link .btn-code}
<a href="#" class="btn-link btn-bib" data-bib-key="chen2026onepred"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2605.23668.json)](https://arxiv.org/abs/2605.23668)
  </div>
</div>




<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        Preprint
      </div>
      <a href="https://arxiv.org/abs/2608.01837"><img src='images/paper_overview/PCSD.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/icon/meituan.svg" alt="icon" style="height:22px; vertical-align:middle;"> PCSD: Persistent Consistency for Self-Distillation in Agentic Reinforcement Learning.**  
  
  🧑‍💻 Chunji Lv\*, Yangguang Wei\*, <ins>**Junlin Liu**\*</ins>, Yang Gao, Ming Liu, Xinming Wang, Jinyang Wu, <br>Guoren Wang, Changsheng Li.
  <br>
  <div class="paper-topics">
    <span class="paper-topic">Agentic RL</span>
    <span class="paper-topic">On-Policy Self-Distillation</span>
    <span class="paper-topic">Adaptive Weighting</span>
  </div>
[<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2608.01837){:.btn-link .btn-paper}
[<img src='images/icon/huggingface.svg' alt=""> HF](https://huggingface.co/papers/2608.01837){:.btn-link .btn-hf}
<a href="#" class="btn-link btn-bib" data-bib-key="lv2026pcsd"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2608.01837.json)](https://arxiv.org/abs/2608.01837)
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        Preprint
      </div>
      <img src='images/paper_overview/look_end.png' alt="sym" width="100%">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/icon/bytedance.svg" alt="icon" style="height:22px; vertical-align:middle;"> Look to the End: Anticipating Learning Dynamics for Self-Improving Language Models.**  
  
  🧑‍💻 Binjia Zhou, Zhixin Wang, <ins>**Junlin Liu**</ins>, Haiyang Yu, Gengyuan Liu, Xu Ji, Zhipeng Liu, Xiangtai Li, Jiacong Wang.
  <br>
  <div class="paper-topics">
    <span class="paper-topic">Recursive Self-Improvement</span>
    <span class="paper-topic">Reinforcement Learning</span>
    <span class="paper-topic">Training Data Selection</span>
  </div>
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        Preprint
      </div>
      <a href="https://arxiv.org/abs/2607.28037"><img src='images/paper_overview/ClawTrack.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/longcat.svg" alt="icon" style="height:25px; vertical-align:middle;"> ClawTrack: Towards Trace-Level Evaluation and Improvement of Real-World Autonomous Agents.**  
  
  🧑‍💻 Xingjian Wu, Xuhang Zhu, Xingchen Liu, <ins>**Junlin Liu**</ins>, Jianing Wang, Linsen Guo, Xiaoyu Li, <br>Xuezhi Cao, Xunliang Cai.
  <br>
  <div class="paper-topics">
    <span class="paper-topic">Agent Evaluation</span>
    <span class="paper-topic">Long-Horizon Agent</span>
    <span class="paper-topic">Real-World Interaction</span>
  </div>
[<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2607.28037){:.btn-link .btn-paper}
[<img src="images/icon/link.svg" alt=""> ProjectPage](https://1997-hank-wu.github.io/ClawTrack-Leaderboard/){:.btn-link .btn-home}
<a href="#" class="btn-link btn-bib" data-bib-key="wu2026clawtrack"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2607.28037.json)](https://arxiv.org/abs/2607.28037)
  </div>
</div>





<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        Preprint
      </div>
      <a href="https://arxiv.org/pdf/2607.19747"><img src='images/paper_overview/Rubric_set.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/icon/tencent.svg" alt="icon" style="height:25px; vertical-align:middle;"> Beyond Relevance-Centric Retrieval: Rubric-Oriented Document Set Selection and Ranking.**  
  
  🧑‍💻 Kailin Jiang, Lei Liu, Jian Xi, Hui Xu, <ins>**Junlin Liu**</ins>, Baochen Fu, Shaoqing Ren, Bin Li, Vichwang, <br>Yu Lu, Haibo Shi.
  <br>
  <div class="paper-topics">
    <span class="paper-topic">Retrieval-Augmented Generation</span>
    <span class="paper-topic">Retrieval Evaluation</span>
    <span class="paper-topic">Rubric-Guided</span>
  </div>
[<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/pdf/2607.19747){:.btn-link .btn-paper}
[<img src="images/icon/github.svg" alt=""> Code](https://github.com/Rubric4Setwise/Rubric4Setwise){:.btn-link .btn-code}
[<img src="images/icon/link.svg" alt=""> ProjectPage](https://rubric4setwise.github.io/){:.btn-link .btn-home}
[<img src='images/icon/huggingface.svg' alt=""> HF](https://huggingface.co/collections/placeholder){:.btn-link .btn-hf}
<a href="#" class="btn-link btn-bib" data-bib-key="jiang2026beyond"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Stars](https://img.shields.io/github/stars/Rubric4Setwise/Rubric4Setwise?style=flat&label=Stars)](https://github.com/Rubric4Setwise/Rubric4Setwise)
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2607.19747.json)](https://arxiv.org/abs/2607.19747)
  </div>
</div>


<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        Preprint
      </div>
      <a href="https://arxiv.org/abs/2608.12996"><img src='images/paper_overview/ATOBench.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/alibaba.svg" alt="icon" style="height:30px; vertical-align:middle;"> ATOBench: Tracing How Autonomous Penetration-Testing Agents Verify Vulnerabilities When Target Evidence Lies.**  
  
  🧑‍💻 Qiyang Chen, Yixi Li, Fengwei Zhang, <ins>**Junlin Liu**</ins>.
  <br>
  <div class="paper-topics">
    <span class="paper-topic">Agent Evaluation</span>
    <span class="paper-topic">Penetration Testing</span>
    <span class="paper-topic">Agent Security</span>
  </div>
[<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2608.12996){:.btn-link .btn-paper}
[<img src="images/icon/github.svg" alt=""> Code](https://github.com/daxtar2/ATOBench){:.btn-link .btn-code}
<a href="#" class="btn-link btn-bib" data-bib-key="chen2026atobench"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2608.12996.json)](https://arxiv.org/abs/2608.12996)
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        Preprint
      </div>
      <img src='images/paper_overview/HalluAgent.png' alt="sym" width="100%">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/alibaba.svg" alt="icon" style="height:30px; vertical-align:middle;"> HalluAgent: Type-Conditioned Visual Evidence for Hallucination Mitigation in Large Vision-Language Models.**  
  
  🧑‍💻 Ruipeng Zhang, Zhangtianyi Chen, Zixuan Huang, <ins>**Junlin Liu**</ins>, Tong Ji, Ruibo Duan.
  <br>
  <div class="paper-topics">
    <span class="paper-topic">Multi-modal Agents</span>
    <span class="paper-topic">Agent Hallucination</span>
    <span class="paper-topic">Tool-Use</span>
  </div>
  </div>
</div>



<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        Preprint
      </div>
      <a href=""><img src='images/paper_overview/LRR.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/icon/bytedance.svg" alt="icon" style="height:22px; vertical-align:middle;"> Latent Rule Reasoning.**  
  
  🧑‍💻 Yuxuan Liang, Xu Li, Haotian Chen, Xiaolei Chen, Zhe Liu, Yuchuan Wu, Rui Zhu, Bohan Zhang, Wenjuan Meng, <ins>**Junlin Liu**</ins>, Haiyang Yu, Fan Shi, Xiangyang Xue.
  <br>
  <div class="paper-topics">
    <span class="paper-topic">Latent Space Reasoning</span>
    <span class="paper-topic">On-Policy Self-Distillation</span>
    <span class="paper-topic">Rule Induction & Execution</span>
  </div>
  </div>
</div>




<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        Preprint
      </div>
      <img src='images/paper_overview/SAW.png' alt="sym" width="100%">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/icon/meituan.svg" alt="icon" style="height:22px; vertical-align:middle;"> EATW: Entropy-Adaptive Token Weighting for Mitigating Frame-Level Attention Sinks in Video Reasoning.**
  
  🧑‍💻 Gengyuan Liu, Shaoxiang Chen, Qinwen Wu, Jiajun Dong, Zhenhao Wang, Junxuan Du, <ins>**Junlin Liu**</ins>, Xu Ji, Jiacong Wang.
  <br>
  <div class="paper-topics">
    <span class="paper-topic">Video Reasoning</span>
    <span class="paper-topic">Multimodal RL</span>
    <span class="paper-topic">Adaptive Reweighting</span>
  </div>
  </div>
</div>




<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <div class="badge" style="background-color: rgb(231, 77, 60); color: white; font-weight: bold;">
        Preprint
      </div>
      <a href="https://arxiv.org/abs/2610.26926"><img src='images/paper_overview/AtomSD.png' alt="sym" width="100%"></a>
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
  
  **<img src="../images/icon/meituan.svg" alt="icon" style="height:22px; vertical-align:middle;"> AtomSD: Procedural Atom-Guided Self-Distillation for LLM Agents.**  
  
  🧑‍💻 Bohan Yu, Pengfei Cao, Kai Tian, Chen Han, Shi-Yang Li, Chenxi Zhou, <ins>**Junlin Liu**</ins>, Cao Liu, Ke Zeng, Jun Zhao, Kang Liu.
  <br>
  <div class="paper-topics">
    <span class="paper-topic">LLM Agents</span>
    <span class="paper-topic">On-Policy Self-Distillation</span>
    <span class="paper-topic">Knowledge Atomization</span>
  </div>

[<img src="images/icon/paper.svg" alt=""> Paper](https://arxiv.org/abs/2610.26926){:.btn-link .btn-paper}
[<img src="images/icon/github.svg" alt=""> Code](https://github.com/SharkSpicy-NLP/AtomSD){:.btn-link .btn-code}
<a href="#" class="btn-link btn-bib" data-bib-key="yu2026atomsdproceduralatomguidedselfdistillation"><img src="images/icon/bibtex.svg" alt=""> BIB</a>
[![Citations](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/AaronLiu0702/AaronLiu0702.github.io/main/badges/citations/2610.26926.json)](https://arxiv.org/abs/2610.26926)
  </div>
</div>
</div>


