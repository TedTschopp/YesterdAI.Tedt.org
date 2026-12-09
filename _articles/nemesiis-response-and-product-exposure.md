---
title: OpenAI’s NemesIIS response separates shared code from actual exposure
summary: OpenAI’s new NemesIIS account finds different attack requirements in tested Exchange and SharePoint
  servers. Microsoft’s advisory extends the affected scope to .NET Framework applications.
section: Security
topics:
- security
- evaluation
- infrastructure
evidence_type: vendor
reader_job: How should an incident team turn an AI-assisted vulnerability finding in shared software into
  product-specific remediation?
takeaways:
- OpenAI reports different attack requirements in its Exchange and SharePoint test environments, despite
  their shared vulnerable component.
- Microsoft’s advisory reaches beyond those products; remediation needs the affected .NET Framework versions
  and applications.
leader_action: Assign owners to affected applications and verify remediation against Microsoft’s product-specific
  guidance.
individual_action: Keep the deployed version, reachable application path, required permissions and post-update
  checks with each affected asset.
eligibility:
  url: https://openai.com/index/vulnerability-response-with-ai
  published_at: '2026-12-08T18:00:00Z'
  precision: second
  verification: publisher_api
  evidence: OpenAI’s official news RSS item for this exact URL gives Tue, 08 Dec 2026 18:00:00 GMT. The
    complete original article visibly dates December 8. Microsoft’s own CNA advisory was public December
    8 at 16:00 UTC; its last CNA update, December 8 20:49:34.389 UTC, precedes cutoff. No post-cutoff
    ADP enrichment was used.
  event: original_publication
  verified_at: '2026-12-09T16:29:55.558291Z'
sources:
- url: https://openai.com/index/vulnerability-response-with-ai
  title: Scaling a coordinated response to critical vulnerabilities
  publisher: OpenAI
  published_at: '2026-12-08T18:00:00Z'
  kind: vendor
- url: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  title: '.NET Framework remote code execution vulnerability: CVE-2026-142748'
  publisher: Microsoft Security Response Center
  published_at: '2026-12-08T16:00:00.000Z'
  kind: vendor
  timestamp_evidence: Microsoft CNA datePublic in the official CVE record. Registry datePublished is 2026-12-08T17:59:34.908Z;
    Microsoft CNA last updated 2026-12-08T20:49:34.389Z. The registry wrapper was later enriched after
    cutoff; those ADP additions are excluded.
rank: 1
article_id: art_ed1489c8631c87b3
story_key: https://openai.com/index/vulnerability-response-with-ai
edition_date: '2026-12-09'
published_at: '2026-12-09T16:29:55.558291Z'
format: brief
reading_minutes: 2
writing_style: ted-writing-style
writing_style_version: 1.0.0
editorial_contract: 2
feed_name: TedTschopp News Graph - Top Stories
feed_id: sty_5697ce84519f5afc
feed_url: https://openai.com/index/vulnerability-response-with-ai
feed_title: OpenAI uses Codex and AI models to coordinate responses to critical software vulnerabilities,
  assess risk across products, and develop protections before patches are released [ * ] [ ◼ ]
feed_summary: OpenAI is leveraging its Codex AI and frontier models to help security researchers and developers
  identify and respond to critical vulnerabilities in widely used software. By analyzing software binaries
  and configurations, OpenAI assists in tracing the impact of flaws across different products, enabling
  coordinated efforts to protect customers ahead of public disclosures and patch availability. A recent
  example involved a serious vulnerability in .NET affecting Microsoft Exchange Server and SharePoint
  Server, discovered by Searchlight Cyber and investigated jointly with OpenAI. The teams used AI to determine
  differing risk levels and tested temporary defenses while Microsoft developed official patches. OpenAI
  is expanding access to its AI tools for trusted security researchers and organizations to accelerate
  vulnerability discovery and response, aiming to improve global software security amid increasing threats.
feed_published_at: '2026-12-08T18:00:00Z'
feed_snapshot: docs/runs/2026-12-09-feed-snapshot.json
rating: Important
technical_rating: Important
---

Two products can share a vulnerable component and still expose different attack paths. In [OpenAI’s new account of the NemesIIS investigation](https://openai.com/index/vulnerability-response-with-ai), researchers used Codex to examine software shared by Microsoft Exchange Server and SharePoint Server, then checked the findings in laboratory systems they controlled.

OpenAI says Adam Kues of Searchlight Cyber discovered the vulnerability using Codex and Daybreak models. On the Exchange server OpenAI tested, an attacker could execute code without signing in. On its SharePoint test server, exploitation required an account allowed to add or edit site content. Those conditions describe the tested environments, leaving other versions and configurations to be assessed.

The team reports jointly disclosing the findings to Microsoft, notifying the U.S. Cybersecurity and Infrastructure Security Agency and testing temporary protections while a patch was prepared. This is a supplier’s account of a coordinated investigation. It supplies a concrete example of AI-assisted response, without measuring how much faster another organization could complete that work.

[Microsoft’s advisory for CVE-2026-142748](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748) broadens the inventory question. The flaw concerns .NET Framework’s ASP.NET runtime compilation pipeline, which third-party applications can also use. Microsoft directs customers to install the applicable .NET Framework security updates on affected Windows systems and restart them. Its guidance excludes .NET 5 and later and .NET Core.

For the team receiving this report, start with deployed applications and versions. Attach the exposed route, relevant permissions and responsible owner to each affected asset. An Exchange finding can justify urgent investigation without establishing the same access requirements for SharePoint or a custom application.

Keep the update and the evidence that it reached the running system together. Check required application behavior after the restart, and preserve a recovery route for a failed update. The useful contribution from AI is evidence that helps responders choose and verify an action. The incident still needs someone to establish which systems were repaired.
