# Architecture Overview

The Stars Cafe backend follows a clean architecture approach where responsibilities are carefully separated into concentric layers. This separation makes the codebase easier to reason about, simplifies testing, and enables future technology swaps (e.g. a different database or delivery mechanism) without disrupting core business rules.

## Layered structure

| Layer | Location | Responsibilities |
| --- | --- | --- |
| **Domain** | `backend/src/domain` | Contains enterprise-wide business rules. Entities such as `Order` encapsulate invariants and validation. Repository interfaces declare the operations the domain requires without committing to a concrete database. |
| **Application** | `backend/src/application` | Coordinates use cases. Orchestrates domain entities through command/query handlers such as `CreateOrder`, `ListOrders`, and `DeleteOrder`. Application services (e.g. `timeFormatter`) provide reusable helpers that remain infrastructure agnostic. |
| **Infrastructure** | `backend/src/infrastructure` | Implements external concerns such as MySQL persistence and clock access. The `MySqlOrderRepository` fulfils the domain repository contract using parameterised SQL within transactions. |
| **Interface** | `backend/src/interfaces/http` | Adapts use cases to HTTP. Controllers translate requests into use-case invocations, routes declare express endpoints, and middleware handles error propagation as well as 404 responses. |

The `backend/src/server.js` bootstrapper wires these layers together via dependency injection, providing repositories and clocks to the use cases.

## SOLID principles in practice

- **Single Responsibility** – Each module has one reason to change: controllers manage HTTP concerns, use cases encapsulate business flows, repositories handle persistence.
- **Open/Closed** – New persistence strategies or transport adapters can be added by implementing the corresponding interface without modifying existing core logic.
- **Liskov Substitution** – The repository interface guarantees consistent behaviour regardless of the backing implementation (e.g. MySQL today, DynamoDB tomorrow).
- **Interface Segregation** – Use cases consume only the methods they need from the `OrderRepository` contract instead of a bloated gateway.
- **Dependency Inversion** – High-level use cases depend on abstractions (`OrderRepository`, `Clock`) rather than concrete classes. The bootstrapper injects the infrastructure implementations at runtime.

## Front-end modularity

The front-end mimics the same philosophy by keeping configuration (`scripts/config`), state management (`scripts/storage`), and page-specific controllers (`scripts/pages`) separate. ES modules make dependencies explicit, and each module exposes a small surface area aligned with its single responsibility.
