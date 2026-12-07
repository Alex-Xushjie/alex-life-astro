---
title: Configure an eBGP session in a lab
description: Configure an eBGP session in a lab for network engineering practice.
kind: Configuration
technologies: [BGP]
vendors: [Cisco]
reviewedForPublication: true
---

Use two lab routers with a directly connected link. Assign addresses from 192.0.2.0/24 and use distinct private ASNs, such as 64512 and 64513.

Configure each router with its own ASN and point the neighbor at the peer's link address and ASN. Enable the intended address family and apply explicit import and export policies before advertising a test prefix.

Verify the session is Established, then check advertised, received and installed prefixes independently.
