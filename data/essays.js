// Essay guides. Rubric points follow the current College Board AP U.S. History rubrics.
window.APUSH = window.APUSH || { units: {} };

window.APUSH.essays = {
  dbq: {
    name: "DBQ",
    full: "Document-Based Question",
    meta: [
      { label: "Points", value: "7" },
      { label: "Incl. 15 min reading", value: "60 min" },
      { label: "Exam weight", value: "25%" },
      { label: "Documents", value: "7" },
    ],
    rubric: [
      {
        id: "thesis",
        category: "A. Thesis / Claim",
        points: 1,
        items: [
          {
            id: "dbq-thesis",
            text: "Make a historically defensible claim that answers the prompt and sets up a line of reasoning.",
            detail:
              "It has to be an argument, not a restatement of the prompt. Put it in the intro or conclusion (the intro is safer), in one or more sentences next to each other. Strong pattern: \"Although X, Y because A, B, and C.\"",
          },
        ],
      },
      {
        id: "context",
        category: "B. Contextualization",
        points: 1,
        items: [
          {
            id: "dbq-context",
            text: "Describe the broader historical context relevant to the prompt.",
            detail:
              "Cover events, developments, or processes before, during, or continuing through the period in the prompt. Write 3–4 sentences, not a one-line mention, and tie the last one into your thesis. Usually goes first in the intro.",
          },
        ],
      },
      {
        id: "evidence",
        category: "C. Evidence",
        points: 3,
        items: [
          {
            id: "dbq-ev-1",
            text: "Evidence from the documents (1 pt): accurately describe the content of at least 3 documents to address the prompt.",
            detail: "Describe what the document says in your own words. Don't just quote it or list it.",
          },
          {
            id: "dbq-ev-2",
            text: "Evidence from the documents (+1 pt, 2 total): use the content of at least 4 documents to support an argument about the prompt.",
            detail:
              "Each document has to back up a claim. Aim for 6 of the 7 documents for a safety cushion, and cite them as (Doc 3).",
          },
          {
            id: "dbq-ev-3",
            text: "Evidence beyond the documents (1 pt): use at least one more specific piece of evidence, not found in the documents, that is relevant to an argument about the prompt.",
            detail:
              "Name a specific event, person, law, or court case and explain how it supports your argument. Don't reuse your contextualization evidence. Aim for two outside examples to be safe.",
          },
        ],
      },
      {
        id: "analysis",
        category: "D. Analysis & Reasoning",
        points: 2,
        items: [
          {
            id: "dbq-hipp",
            text: "Sourcing (1 pt): for at least 2 documents, explain how or why the historical situation, intended audience, purpose, or point of view is relevant to the argument.",
            detail:
              "Use HIPP. Don't just name the author's point of view; explain why it matters (e.g., \"Because Calhoun was a South Carolina planter, he had an economic stake in opposing the tariff, which explains…\"). Source 3–4 documents to be safe.",
          },
          {
            id: "dbq-complex",
            text: "Complexity (1 pt): show a complex understanding of the historical development in the prompt, using evidence to support an argument.",
            detail:
              "Ways to earn it: explain multiple causes or effects, both continuity and change, similarities and differences, connections across periods or regions, several perspectives, or corroborating, qualifying, or modifying an argument. It has to run through the whole essay, not sit in one sentence. Sourcing 4+ documents well can also earn it.",
          },
        ],
      },
    ],
    card: {
      title: "HIPP for sourcing",
      items: [
      { letter: "H", word: "Historical situation", q: "What was happening when and where this was created? How does that shape it?" },
      { letter: "I", word: "Intended audience", q: "Who was it written for? How does that audience change what the author says?" },
      { letter: "P", word: "Purpose", q: "Why was it created? To persuade, record, justify, or protest?" },
      { letter: "P", word: "Point of view", q: "Who is the author, and how does their identity (class, region, gender, job) shape the message?" },
    ]},
    outline: [
      {
        part: "Intro (≈5 min)",
        body: "3–4 sentences of contextualization → thesis with a clear line of reasoning (your 2–3 categories).",
      },
      {
        part: "Body ¶1 — Category 1",
        body: "Topic sentence (claim) → 2–3 docs described and tied to the claim → HIPP on at least one → outside evidence → sentence linking back to the thesis.",
      },
      {
        part: "Body ¶2 — Category 2",
        body: "Same structure. Use different documents. Add another HIPP if you can.",
      },
      {
        part: "Body ¶3 — Category 3 / Counterpoint",
        body: "Use the rest of the documents. A counterargument or qualifying paragraph (\"However…\") is a natural way to build complexity.",
      },
      {
        part: "Conclusion (optional)",
        body: "Restate the thesis in new words. Optionally connect to a later period (a possible complexity point).",
      },
    ],
    tips: [
      "Use the 15-minute reading period to group documents into 2–3 categories and jot HIPP notes in the margins.",
      "Don't summarize the documents in order. Organize paragraphs by argument, not by document number.",
      "Every document you use should answer \"so what?\" by connecting back to the thesis.",
      "Write your outside evidence down while you read, before you forget it.",
      "Wording to remember: you need 4 documents to support an argument for 2 points, 3 documents just to describe for 1 point.",
      "Budget about 40–45 minutes of writing and leave 2 minutes to check that your thesis actually answers the prompt.",
    ],
  },
};

window.APUSH.essays.saq = {
  name: "SAQ",
  full: "Short-Answer Questions",
  meta: [
    { label: "Points (3 each)", value: "9" },
    { label: "Time", value: "40 min" },
    { label: "Exam weight", value: "20%" },
    { label: "Q1, Q2 + Q3 or Q4", value: "3 Qs" },
  ],
  intro:
    "You answer three SAQs. Q1 (secondary source, 1754–1980) and Q2 (primary source, 1754–1980) are required. Then pick Q3 (no source, 1491–1877) or Q4 (no source, 1865–present). Each part (a, b, c) is worth 1 point. No thesis is needed. Just answer directly in complete sentences.",
  rubric: [
    {
      id: "every-part",
      category: "Every part (a, b, c): use ACE",
      points: 1,
      perPart: true,
      items: [
        { id: "saq-a", text: "A — Answer: answer the question directly in your first sentence, using the prompt's own verb (identify, describe, explain).", detail: "\"Identify\" needs a correct answer. \"Describe\" needs details. \"Explain\" needs how or why, with cause and effect." },
        { id: "saq-c", text: "C — Cite: back it up with a specific piece of evidence (a named person, law, event, or date).", detail: "\"People protested\" is too vague. \"The 1913 women's suffrage parade in Washington, D.C.\" is specific." },
        { id: "saq-e", text: "E — Explain: connect the evidence back to the question with \"This shows that…\" or \"Because…\"", detail: "This is where most lost points happen. Spell out the link; the reader won't assume it." },
      ],
    },
    {
      id: "source",
      category: "Source-based questions (Q1 & Q2)",
      points: 0,
      items: [
        { id: "saq-src-1", text: "Read the question parts first, then the source, so you know what to look for.", detail: "" },
        { id: "saq-src-2", text: "For Q1 (two historians or one interpretation), state each historian's main argument in your own words.", detail: "If asked for a difference, describe both sides explicitly. Don't just describe one." },
        { id: "saq-src-3", text: "When a part asks for evidence \"not in the excerpt,\" use outside knowledge, not the source itself.", detail: "" },
      ],
    },
    {
      id: "format",
      category: "Format checks",
      points: 0,
      items: [
        { id: "saq-f-1", text: "Label every part (a), (b), (c) and keep each answer in its own box.", detail: "Anything written outside the box isn't scored." },
        { id: "saq-f-2", text: "Write 2–4 complete sentences per part. No bullet points.", detail: "" },
        { id: "saq-f-3", text: "Stay in the time period the question names.", detail: "Evidence from the wrong era won't earn the point even if it's accurate." },
      ],
    },
  ],
  score: { total: 9, label: "points possible across 3 SAQs" },
  card: {
    title: "ACE method",
    items: [
      { letter: "A", word: "Answer", q: "Respond to the exact task verb in sentence one." },
      { letter: "C", word: "Cite", q: "Give a specific, named piece of historical evidence." },
      { letter: "E", word: "Explain", q: "Show how the evidence proves your answer." },
    ],
  },
  outline: [
    { part: "Budget ≈ 13 min per question", body: "About 4 minutes per part, plus a minute to read the source." },
    { part: "Part (a)", body: "Answer → cite → explain, in 2–3 sentences." },
    { part: "Part (b)", body: "Same structure. If it asks for a second example, make it clearly different from (a)." },
    { part: "Part (c)", body: "Often asks about a change, a continuity, or a cause. Name it, then prove it." },
  ],
  tips: [
    "SAQs reward precision over length. A tight, specific answer beats a long, vague one.",
    "Know the task verbs. Identify means name it; describe means give details; explain means show how or why.",
    "For Q3/Q4, choose the period you know best. Read both before you commit.",
    "Don't contradict yourself. If you give two answers and one is wrong, you can lose the point.",
  ],
};

window.APUSH.essays.leq = {
  name: "LEQ",
  full: "Long Essay Question",
  meta: [
    { label: "Points", value: "6" },
    { label: "Suggested time", value: "40 min" },
    { label: "Exam weight", value: "15%" },
    { label: "Choice", value: "1 of 3 prompts" },
  ],
  intro:
    "You choose one of three prompts, each from a different time span (1491–1800, 1800–1898, 1890–2001). All three use the same historical reasoning skill: causation, comparison, or continuity and change over time (CCOT). There are no documents, so all your evidence comes from what you know.",
  rubric: [
    {
      id: "thesis",
      category: "A. Thesis / Claim",
      points: 1,
      items: [
        {
          id: "leq-thesis",
          text: "Make a historically defensible claim that answers the prompt and sets up a line of reasoning.",
          detail: "Put it in the intro or conclusion, in one or more sentences next to each other. Name your categories (e.g., political, economic, social) so the reader can see your argument coming.",
        },
      ],
    },
    {
      id: "context",
      category: "B. Contextualization",
      points: 1,
      items: [
        {
          id: "leq-context",
          text: "Describe the broader historical context relevant to the prompt.",
          detail: "Cover what came before or was happening around the prompt's time period, in 3–4 sentences, and connect it to the topic. A passing phrase won't earn it.",
        },
      ],
    },
    {
      id: "evidence",
      category: "C. Evidence",
      points: 2,
      items: [
        {
          id: "leq-ev-1",
          text: "Evidence (1 pt): give at least two specific, relevant examples of evidence related to the prompt.",
          detail: "Use named laws, events, people, court cases, or statistics, not general statements.",
        },
        {
          id: "leq-ev-2",
          text: "Evidence (+1 pt, 2 total): use specific evidence to support an argument in response to the prompt.",
          detail: "The evidence has to do work: explain how each example proves your claim. Aim for 2–3 pieces per body paragraph.",
        },
      ],
    },
    {
      id: "analysis",
      category: "D. Analysis & Reasoning",
      points: 2,
      items: [
        {
          id: "leq-reason",
          text: "Reasoning (1 pt): use historical reasoning (comparison, causation, or CCOT) to frame or structure an argument that addresses the prompt.",
          detail: "Causation: explain why something led to the result. Comparison: give similarities and differences, and why. CCOT: show what changed and what stayed the same, and why.",
        },
        {
          id: "leq-complex",
          text: "Complexity (1 pt): show a complex understanding of the historical development that is the focus of the prompt, using evidence to support an argument.",
          detail: "Ways to earn it: explain both similarity and difference, or both continuity and change; distinguish short-term from long-term causes; weigh which cause mattered most; connect across periods or regions; or address a counterargument. Weave it throughout the essay.",
        },
      ],
    },
  ],
  card: {
    title: "Pick your reasoning",
    items: [
      { letter: "C", word: "Causation", q: "What caused it, or what were its effects? Rank or weigh the causes." },
      { letter: "≈", word: "Comparison", q: "How were two things alike and different, and why?" },
      { letter: "Δ", word: "CCOT", q: "What changed, what stayed the same, and why?" },
    ],
  },
  outline: [
    { part: "Plan (≈5 min)", body: "Pick the prompt where you know the most specific evidence. Jot down 6–8 pieces of evidence, then group them into 2–3 categories." },
    { part: "Intro", body: "Contextualization (3–4 sentences) → thesis that names your categories and uses the reasoning skill." },
    { part: "Body ¶1–2", body: "Topic sentence (a claim) → 2–3 pieces of specific evidence → explain how each supports the claim → link back to the thesis." },
    { part: "Body ¶3 (complexity)", body: "A counterpoint, a continuity alongside the change, or a long-term effect. This is the easiest place to earn complexity." },
    { part: "Conclusion", body: "Restate the thesis in new words. You can connect to a later period." },
  ],
  tips: [
    "Pick the prompt based on evidence, not on which topic sounds most interesting.",
    "Use the prompt's exact time period and stay inside it, apart from your context.",
    "Each paragraph should argue something. Don't just narrate what happened.",
    "If the prompt says \"evaluate the extent,\" take a clear position (\"to a large extent…\") and qualify it.",
  ],
};
