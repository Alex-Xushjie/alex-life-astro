---
title: Troubleshoot a BGP session stuck in Active
description: Troubleshoot a BGP session stuck in Active for network engineering practice.
kind: Troubleshooting
technologies: [BGP]
vendors: [Cisco]
reviewedForPublication: true
---

Check reachability from the configured source address and confirm that the neighbor is listening on TCP port 179. Compare the source and destination of the connection with the addresses configured on both peers.

Once TCP connects, compare the peer ASN and authentication settings. Review the last reset reason before changing timers or clearing the session.
