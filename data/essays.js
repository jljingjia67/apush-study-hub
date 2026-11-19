// Essay guides. Rubric points follow the current College Board AP U.S. History rubrics.
window.APUSH = window.APUSH || { units: {} };

window.APUSH.essays = {
  dbq: {
    name: "DBQ",
    full: "Document-Based Question",
    meta: [
      { label: "Points", value: "7" },
      { label: "Time", value: "60 min (15 reading + 45 writing)" },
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
    hipp: [
      { letter: "H", word: "Historical situation", q: "What was happening when and where this was created? How does that shape it?" },
      { letter: "I", word: "Intended audience", q: "Who was it written for? How does that audience change what the author says?" },
      { letter: "P", word: "Purpose", q: "Why was it created? To persuade, record, justify, or protest?" },
      { letter: "P", word: "Point of view", q: "Who is the author, and how does their identity (class, region, gender, job) shape the message?" },
    ],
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
