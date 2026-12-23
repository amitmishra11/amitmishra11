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
