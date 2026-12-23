<p align="center">
  <img src="assets/banner.svg" alt="Amit Mishra, Software Engineer at Cisco Systems" width="100%"/>
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/amit-mishra-030454223/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="mailto:amit.mishra.iitbhu@gmail.com">Email</a> &nbsp;·&nbsp;
  <a href="https://github.com/amitmishra11/fleetlens">FleetLens</a>
</p>

I’m a software development and AI engineer who builds event-driven services and the systems behind AI agents, and like finding the bugs that hide at the edges: overflows, race-prone shared state, off-by-one ranges. IIT (BHU) Electrical Engineering ’25, GPA 9.13/10.

## Software development engineering

At **Cisco** (Software Engineer, Aug 2025 – present):

- Architected a full-stack workflow execution platform in Java, Spring Boot and React: **70% less infrastructure**, **30% more task parallelism**.
- Built a real-time cluster scheduling algorithm using AI-driven heuristics: **40% lower execution latency**.
- Integrated Kafka pipelines across microservices with **99.9% reliability**, and cut MongoDB retrieval times by **30%**.
- Built a no-code workflow automation app that has run **200+ workflow executions**.

As an intern (May – Jul 2024): a Spring Boot service processing 150+ REST APIs, site and role-based access control, telemetry, and Jenkins/Docker CI/CD.

## AI engineering

- **Retrieval:** production RAG pipelines on PostgreSQL + pgvector that ground LLM responses in enterprise data.
- **Agent tooling:** MCP servers and integrations connecting AI agents to enterprise tools, APIs and data.
- **Applied AI:** a smart-lab AI skill for Cisco Catalyst Center that adds intelligent control to lab inventory.

## Featured: [FleetLens](https://github.com/amitmishra11/fleetlens)

Runtime observability for Spring Boot + Kafka fleets: four signals, one incident timeline.

```mermaid
flowchart LR
    A[Schema drift] --> E((Correlation<br/>engine))
    B[Trace replay] --> E
    C[JVM heap / Kafka lag] --> E
    D[Live config audit] --> E
    E --> T[Incident timeline] --> U[React dashboard + REST API]
```

## Open source

<!--MERGED_PRS_START-->
![Merged PRs](https://img.shields.io/badge/Merged%20PRs-28-8957e5?style=for-the-badge&labelColor=0d1117) ![Projects](https://img.shields.io/badge/Projects-25-238636?style=for-the-badge&labelColor=0d1117) ![Combined stars](https://img.shields.io/badge/Combined%20stars-182k%2B-e3b341?style=for-the-badge&labelColor=0d1117)

| Project | Stars | Highlight | Merged |
|---|---|---|---|
| [rclone/rclone](https://github.com/rclone/rclone) | ⭐ 62k | [#9551](https://github.com/rclone/rclone/pull/9551) fs: fix negative offset when a suffix Range request exceeds object size | 2026-07-04 |
| [directus/directus](https://github.com/directus/directus) | ⭐ 39k | [#27793](https://github.com/directus/directus/pull/27793) Fix TUS uploads not respecting FILES_MIME_TYPE_ALLOW_LIST | 2026-07-10 |
| [nextcloud/server](https://github.com/nextcloud/server) | ⭐ 38k | [#61630](https://github.com/nextcloud/server/pull/61630) fix(files_sharing): reject custom share tokens longer than the db column | 2026-06-30 |
| [go-task/task](https://github.com/go-task/task) | ⭐ 16k | [#2894](https://github.com/go-task/task/pull/2894) fix: don't mutate shared matrix AST when resolving `ref:` rows | 2026-06-28 |
| [shopspring/decimal](https://github.com/shopspring/decimal) | ⭐ 7.5k | [#426](https://github.com/shopspring/decimal/pull/426) fix: normalize exponent in rounding functions and support negative precision… | 2026-10-04 |
| [wger-project/wger](https://github.com/wger-project/wger) | ⭐ 7.4k | [#2415](https://github.com/wger-project/wger/pull/2415) Require POST for password reset and user (de)activation | 2026-07-09 |
| [ory/dockertest](https://github.com/ory/dockertest) | ⭐ 4.5k | [#667](https://github.com/ory/dockertest/pull/667) build: restore BuildOptions.Version for selecting the builder | 2026-10-14 |
| [rust-lang/hashbrown](https://github.com/rust-lang/hashbrown) | ⭐ 3.0k | [#736](https://github.com/rust-lang/hashbrown/pull/736) Use wrapping arithmetic in ProbeSeq::move_next to avoid overflow | 2026-07-06 |
| [crweiner/hacktoberfest-swag-list](https://github.com/crweiner/hacktoberfest-swag-list) | ⭐ 1.5k | [#582](https://github.com/crweiner/hacktoberfest-swag-list/pull/582) Added MindsDB to the Swag list | 2022-10-03 |
| [secureCodeBox/secureCodeBox](https://github.com/secureCodeBox/secureCodeBox) | ⭐ 1.0k | [#3702](https://github.com/secureCodeBox/secureCodeBox/pull/3702) operator: make minio endpoint cluster domain configurable | 2026-06-29 |
| [videolabs/mirrorbits](https://github.com/videolabs/mirrorbits) | ⭐ 600 | [#227](https://github.com/videolabs/mirrorbits/pull/227) rpc: fix MatchMirror substring ambiguity for exact-match names | 2026-07-10 |
| [opencast/opencast](https://github.com/opencast/opencast) | ⭐ 514 | [#7745](https://github.com/opencast/opencast/pull/7745) Fix POST /api/playlists returning 405 without a trailing path segment | 2026-07-14 |
| [stub42/pytz](https://github.com/stub42/pytz) | ⭐ 402 | [#142](https://github.com/stub42/pytz/pull/142) Fix OverflowError in DstTzInfo.localize for dates at datetime extremes | 2026-07-25 |
| [DhanushNehru/breakout-game](https://github.com/DhanushNehru/breakout-game) | ⭐ 16 | [#24](https://github.com/DhanushNehru/breakout-game/pull/24) Code_of_Conduct.md added | 2022-10-04 |
| [boradesanket13/miss-minute](https://github.com/boradesanket13/miss-minute) | ⭐ 12 | [#15](https://github.com/boradesanket13/miss-minute/pull/15) Dark mode added with option of theme change | 2022-10-03 |

<sub>Auto-generated from the GitHub API · 28 merged PRs in other people's repos · updated 2026-12-23</sub>
<!--MERGED_PRS_END-->

## Toolbox

| | |
|---|---|
| **Languages** | Java · C++ · C · Python · JavaScript · SQL |
| **Backend & data** | Spring Boot · Kafka · MongoDB · PostgreSQL |
| **AI engineering** | RAG · pgvector · MCP · AI agents |
| **Frontend & delivery** | React · Docker · Jenkins · GitHub Actions |

## Achievements

Global Rank 3, Codigo ’24 · Global Rank 132, Google Farewell Round ’23 · AIR 583, JEE Main 2021

Top 3 individual, Observe.ai Hackathon · Runner-up, Hackoverflow (Prastuti ’22)

<details>
<summary>GitHub numbers</summary>
<br/>

<!--GH_STATS_START-->
![Public repos](https://img.shields.io/badge/Public%20repos-105-0969da?style=for-the-badge&labelColor=0d1117) ![Stars earned](https://img.shields.io/badge/Stars%20earned-2-e3b341?style=for-the-badge&labelColor=0d1117) ![Followers](https://img.shields.io/badge/Followers-19-d2a8ff?style=for-the-badge&labelColor=0d1117) ![Merged PRs](https://img.shields.io/badge/Merged%20PRs-28-8957e5?style=for-the-badge&labelColor=0d1117)

**Top languages:** `JavaScript` 25% · `EJS` 25% · `Shell` 13% · `Jupyter Notebook` 13% · `Python` 13% · `Java` 13%
<!--GH_STATS_END-->

</details>

---

<p align="center">Open to hard problems in AI infrastructure &amp; distributed systems</p>
