<p align="center">
  <img src="assets/banner.svg" alt="Amit Mishra, Software Engineer at Cisco Systems" width="100%"/>
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/amit-mishra-030454223/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="mailto:amit.mishra.iitbhu@gmail.com">Email</a> &nbsp;·&nbsp;
  <a href="https://github.com/amitmishra11/fleetlens">FleetLens</a>
</p>

I build event-driven backends and AI agent infrastructure, and fix bugs in the open-source tools developers rely on.

<img src="assets/stats.svg" alt="Open-source headline numbers" width="100%"/>

## Contribution analytics

<img src="assets/timeline.svg" alt="Merged pull requests per month" width="100%"/>

<img src="assets/languages.svg" alt="Merged pull requests by language" width="100%"/>

<img src="assets/projects.svg" alt="Largest projects contributed to" width="100%"/>

## Selected contributions

<!--MERGED_PRS_START-->
| Project | Latest merged contribution | PRs |
|---|---|:---:|
| [rclone/rclone](https://github.com/rclone/rclone) | [fs: fix negative offset when a suffix Range request exceeds object size](https://github.com/rclone/rclone/pull/9551) | 1 |
| [directus/directus](https://github.com/directus/directus) | [Fix TUS uploads not respecting FILES_MIME_TYPE_ALLOW_LIST](https://github.com/directus/directus/pull/27793) | 1 |
| [nextcloud/server](https://github.com/nextcloud/server) | [fix(files_sharing): reject custom share tokens longer than the db column](https://github.com/nextcloud/server/pull/61630) | 1 |
| [go-task/task](https://github.com/go-task/task) | [fix: don't mutate shared matrix AST when resolving `ref:` rows](https://github.com/go-task/task/pull/2894) | 1 |
| [shopspring/decimal](https://github.com/shopspring/decimal) | [fix: normalize exponent in rounding functions and support negative precision in Truncate](https://github.com/shopspring/decimal/pull/426) | 1 |
| [wger-project/wger](https://github.com/wger-project/wger) | [Require POST for password reset and user (de)activation](https://github.com/wger-project/wger/pull/2415) | 1 |
| [ory/dockertest](https://github.com/ory/dockertest) | [build: restore BuildOptions.Version for selecting the builder](https://github.com/ory/dockertest/pull/667) | 1 |
| [rust-lang/hashbrown](https://github.com/rust-lang/hashbrown) | [Use wrapping arithmetic in ProbeSeq::move_next to avoid overflow](https://github.com/rust-lang/hashbrown/pull/736) | 1 |
| [secureCodeBox/secureCodeBox](https://github.com/secureCodeBox/secureCodeBox) | [operator: make minio endpoint cluster domain configurable](https://github.com/secureCodeBox/secureCodeBox/pull/3702) | 1 |
| [videolabs/mirrorbits](https://github.com/videolabs/mirrorbits) | [rpc: fix MatchMirror substring ambiguity for exact-match names](https://github.com/videolabs/mirrorbits/pull/227) | 1 |
| [opencast/opencast](https://github.com/opencast/opencast) | [Fix POST /api/playlists returning 405 without a trailing path segment](https://github.com/opencast/opencast/pull/7745) | 1 |
| [stub42/pytz](https://github.com/stub42/pytz) | [Fix OverflowError in DstTzInfo.localize for dates at datetime extremes](https://github.com/stub42/pytz/pull/142) | 1 |

<sub>Projects with 100+ stars, excluding swag lists. Updated 2026-12-23.</sub>
<!--MERGED_PRS_END-->

## Engineering impact at Cisco

<img src="assets/impact.svg" alt="Engineering impact at Cisco" width="100%"/>

- **Software development:** workflow execution platform, cluster scheduling and Kafka pipelines (99.9% reliability).
- **AI engineering:** production RAG on pgvector, MCP servers and agent integrations.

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
