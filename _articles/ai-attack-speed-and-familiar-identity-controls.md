---
title: AI Attack Reports Keep Identity Controls in View
summary: CNBC’s security interviews describe faster AI-assisted attacks using stolen credentials and phishing.
  Response plans still need to account for sessions, access and recovery.
section: Security
topics:
- security
- governance
reader_job: Which identity controls should a security owner inspect when AI increases the pace of familiar
  attacks?
takeaways:
- Security providers quoted by CNBC describe AI-assisted activity that still enters through familiar credential
  and phishing paths.
- Exercise the complete response to a compromised identity, including active sessions and delegated access.
leader_action: Have identity and service owners demonstrate how a compromised account loses access and
  how authorized work resumes.
individual_action: Trace an approved test account through sign-in, session revocation and connected applications,
  recording any access that survives.
evidence_type: reporting
sources:
- url: https://www.cnbc.com/2026/12/25/ai-cyberattacks-stolen-credentials-phishing.html
  title: AI is accelerating cyberattacks. The playbook looks familiar
  publisher: CNBC
  authors:
  - Samantha Subin
  published_at: '2026-12-25T12:00:01Z'
  kind: reporting
rank: 2
article_id: art_8ae9d19bb01e63ea
story_key: https://www.cnbc.com/2026/12/25/ai-cyberattacks-stolen-credentials-phishing.html
edition_date: '2026-12-26'
published_at: '2026-12-26T13:10:01.754306Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
eligibility:
  url: https://www.cnbc.com/2026/12/25/ai-cyberattacks-stolen-credentials-phishing.html
  published_at: '2026-12-25T12:00:01Z'
  precision: second
  verification: jsonld
  evidence: Original NewsArticle JSON-LD, article:published_time and visible time[datetime] all give 2026-12-25T12:00:01+0000.
    dateModified matches. Complete original report read; quoted supplier observations remain attributed
    and older incident disclosures are background, not redated announcements.
  timestamp_url: https://www.cnbc.com/2026/12/25/ai-cyberattacks-stolen-credentials-phishing.html
  verified_at: '2026-12-26T13:03:51.099655+00:00'
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_c278e396314b57c0
feed_url: https://www.cnbc.com/2026/12/25/ai-cyberattacks-stolen-credentials-phishing.html
feed_title: AI is accelerating cyberattacks. The playbook looks familiar [ * ] [ ◼ ]
feed_summary: Artificial intelligence is changing the game for cybersecurity experts, but hackers are
  still using familiar break-in tactics.
feed_published_at: '2026-12-25T12:00:01Z'
feed_snapshot: docs/runs/2026-12-26-feed-snapshot.json
rating: Important
technical_rating: Important
---

A faster attacker can still enter through a stolen password. In [CNBC’s December 25 report](https://www.cnbc.com/2026/12/25/ai-cyberattacks-stolen-credentials-phishing.html), security providers describe AI-assisted activity that repeatedly returns to compromised credentials and phishing.

Samantha Subin reports that Okta identified attacks on chipmakers and news organizations using stolen credentials, while a separate Unit 42 investigation involved phishing emails. Interviewees describe increasing speed and more convincing messages. They also point to gaps in training and in knowing who can access corporate systems.

These are reported incidents and commercially interested security providers’ observations. They do not establish that AI caused every recent attack, or supply a controlled comparison of organizations with and without a particular defense. The operational question is whether a familiar entry path can still support damage at a higher pace.

Choose one important service and ask its owner to demonstrate the response to a compromised identity. Use an approved test account with harmless records. Check how the team identifies its access, ends active sessions and removes delegated permissions in connected applications.

A password reset is one event in that process. The exercise should reveal which sessions or integrations remain usable afterward and who must revoke them. Preserve the times at which the alert arrives, a person accepts responsibility and access actually ends. That makes a delay visible without relying on a description of the procedure.

Include a legitimate user who needs to recover access. An emergency response that leaves the account owner locked out indefinitely can interrupt the business long after the original alert. Give the support team a verified recovery route and a named escalation contact.

Use the result to assign specific repairs: an unowned integration, a missing notification or a session that survives the expected stop. Increased attack speed makes these handoffs more consequential. The useful evidence is a completed containment and recovery path that the service owner can demonstrate.
