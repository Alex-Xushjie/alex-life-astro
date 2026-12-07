---
title: Design BGP preference for dual uplinks
description: Design BGP preference for dual uplinks for network engineering practice.
kind: Design
technologies: [BGP]
vendors: []
reviewedForPublication: true
---

Decide which traffic direction needs a preferred path. Local preference controls outbound selection within your AS. For inbound traffic, check which communities your upstream accepts and test the observed path from outside your network.

Validate failover and recovery separately. Record the expected routes and define how to detect packet loss, asymmetric paths and stale forwarding after a link event.
