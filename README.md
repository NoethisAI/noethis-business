# Noethis

### Specialized AI for risk-sensitive businesses

**Make intelligence useful. Keep sensitive information under appropriate control. Make results reviewable.**

Noethis is developing local-first, domain-specialized intelligence for organizations where inaccurate answers, confidential information and unpredictable inference costs matter. Healthcare is our first research application.

**[Watch the recorded V1 research preview](https://youtu.be/V-z_uTQPziA)** · [Explore the engineering repository](https://github.com/NoethisAI/noethis-engineering) · [Open the fictional walkthrough](index.html)

> V1 research prototype — synthetic examples, not a clinical product or an available production deployment.

## V1 at a glance

| Development evidence | Observed result |
|---|---:|
| Backend and frontend regression passes | **8,297** |
| Local preview interactions under one second | **180/180** |
| Local preview path-level p95 latency | **48.9–76.8 ms** |
| App-only sampled process-tree RSS | **1.39 GB** |
| Synthetic activity events reconciled to CSV | **61/61 across four perspectives** |

The regression result combines 6,542 Python and 1,755 frontend passes; 105 Python tests (34 database-related) and one opt-in frontend browser check were skipped. Ten Python subtests passed separately. Responsiveness and memory are from a historical app-only synthetic preview run on one development Mac: 20 checks per path across nine paths, fixed answers, no resident language model. RSS is a sampled maximum, not whole-device physical memory. The separate later audit exercise reconciled temporary fictional activity, not authenticated or durable records. These measurements are not clinical accuracy, compliance, model-generation speed, customer workload or universal hardware claims. The engineering repository provides the measurement boundaries and a separately reproducible example.

## Live local research results

| Development observation | Selected configuration |
|---|---:|
| Warm generated explanations supported by both reviewers | **12/12** |
| Median checked warm generation | **0.316 s** |
| Warm generation p95 | **0.323 s** |
| Median cold generation | 1.11 s |
| Peak sampled model-process RSS | **4.0 GB** |
| Logical local model storage | 3.3 GB |

A separate local pilot compared four configurations on the same twelve fictional questions from four scenario families. Both reviewers supported 29 of 48 initial warm responses overall. The selected configuration supported all twelve. All 48 initial warm responses returned and passed format and citation checks within one second; all eight cold calls took longer. Sixteen missing-evidence controls withheld generation. Repeated calls were assessed separately. A valid citation alone does not establish a faithful explanation.

These are short, bounded interpretation measurements on one development laptop, separate from the recorded preview and the independent walkthrough. Memory is sampled process-tree RSS and can include shared mappings. Storage is logical referenced file size. Neither is a whole-device memory guarantee. The pilot does not demonstrate unrestricted chat, clinical accuracy, integrated live browser generation or customer workload performance.

## Why Noethis

General-purpose AI can create substantial operational uncertainty when a business needs dependable numerical information, controlled data handling and a clear understanding of what supports an answer. Noethis approaches the problem as a specialized intelligence system, with quality, resource use and failure behavior evaluated explicitly rather than relying on fluent output alone.

| What businesses need | What Noethis is designed to support |
|---|---|
| **Lower AI-related risk** | Identify unsupported inputs, unavailable results and reviewable evidence instead of treating every answer as reliable. |
| **Confidentiality** | Where appropriate, operate within customer-controlled infrastructure rather than requiring external inference for every task. |
| **More controllable cost** | Target local workloads that can avoid hosted-model per-token charges; measure the actual operating cost. |
| **Responsive workflows** | Qualify hardware, memory and response time for the intended work rather than assuming a large remote model is necessary. |
| **Accountability** | Make evidence, activity and limitations easier to review; provide appropriate operational oversight and maintenance. |

These are objectives for future validated implementations, not guaranteed reductions in errors, cost or risk. Local execution alone does not ensure confidentiality or security.

## The product experience

![Choose a perspective and review time, inspect observations, read a prepared explanation and review temporary activity](assets/workflow.png)

The recorded healthcare research preview includes time-aware evidence review, workspaces tailored to different professional perspectives, guided interpretation, forecast availability checks and local session activity review. Its examples are fictional, with live prediction issuance and language generation disabled.

The independent [interactive walkthrough](index.html) shows a small fictional scenario: an observation arrives after its recorded time, the user changes the review cutoff, reads a prepared explanation and exports temporary activity. Rewinding clears the earlier answer. It is not the full product and its perspectives are not access controls.

To try the walkthrough after obtaining these files:

```bash
open index.html
```

Or open the file in a browser on other platforms. No model, external service or package installation is required.

## How Noethis would work with a business

Noethis is exploring a specialization-and-lifecycle service rather than a one-size-fits-all chatbot.

1. **Discover:** identify the workflow, information, users, confidentiality constraints and acceptable failure behavior.
2. **Specialize and validate:** configure an appropriate intelligence system; evaluate quality, difficult cases, operating cost and resource requirements.
3. **Implement:** qualify the intended laptop, workstation or private service, access controls and integration requirements before deployment.
4. **Maintain and improve:** establish independent acceptance criteria, monitoring, review, versioning and reassessment as requirements change.

The proposed commercial model combines scoped implementation with continuing support and maintenance. A locally executed workload may avoid hosted inference fees, but model tokens are still processed and hardware, electricity, storage, maintenance and any approved external services still have costs. Deployment and support commitments would be scoped to each organization.

## Independent example validation

The standalone illustration has seven passing software checks covering time selection, perspective, fixture isolation, export and invalid inputs. Reproduce them with Node.js:

```bash
node --test tests/model.test.cjs
```

The checks concern this illustration only. The fuller research implementation and its historical verification records are private; the public engineering example demonstrates reproducible technical practices without distributing that system.

## Next step

Healthcare is the starting point for investigating responsible transfer to other confidential, evidence-intensive domains. We welcome conversations with research mentors, engineering leaders and prospective design partners about suitable evaluation criteria and realistic pilot requirements.

*Research preview only. Not clinical software, a production compliance assurance, or a replacement for professional judgment.*
