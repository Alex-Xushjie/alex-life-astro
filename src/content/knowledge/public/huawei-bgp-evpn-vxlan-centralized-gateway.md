---
title: "Huawei BGP EVPN VXLAN with Centralized Firewall Gateways"
description: "Extend server VLANs over Huawei BGP EVPN VXLAN and enforce inter-subnet policy at a firewall attached to the service leaf."
kind: Configuration
technologies: [VXLAN, EVPN, BGP]
vendors: [Huawei]
reviewedForPublication: false
---

## Design requirement

Every flow between server subnets must cross a firewall. In this design, the firewall owns the server default gateways, and the Huawei fabric extends the corresponding Layer 2 segments to a service leaf. The service leaf is the VXLAN tunnel endpoint facing the firewall, while the firewall routes and applies security policy.

### Why consider a simpler Layer 2 design?

For a modest fabric with no identified workload mobility or multi-tenancy requirements, VLANs carried to the firewall over a Layer 2 topology can satisfy the same policy requirement. M-LAG can keep eligible dual-homed links active, subject to platform support and the failure behavior of each tier. A multi-tier M-LAG design still needs an explicit loop-prevention and recovery plan.

EVPN VXLAN gives the fabric a routed underlay and limits Layer 2 extension to the segments needed on each VTEP. The trade-off is another control plane and more states to verify. The deciding design requirement here is centralized firewall enforcement, which both approaches can satisfy. This guide implements the EVPN VXLAN option.

## Lab topology and forwarding

This illustrative lab uses two access leaf VTEPs and one service leaf VTEP over a routed spine underlay. The firewall-facing link carries tagged VLANs. The firewall terminates each VLAN on a Layer 3 interface or subinterface.

| Segment | VLAN on firewall handoff | Layer 2 VNI | Firewall gateway |
| --- | --- | --- | --- |
| A | 110 | 10110 | 192.0.2.1/24 |
| B | 120 | 10120 | 198.51.100.1/24 |

The IP underlay connects VTEP loopbacks. BGP EVPN advertises overlay reachability between VTEPs. Each bridge domain maps to a Layer 2 VNI. The service leaf bridges between each of those VNIs and its firewall-facing VLAN.

- **Same subnet, different leaves.** The ingress leaf bridges the frame through the segment's Layer 2 VNI to the destination leaf. This traffic can bypass the firewall. Inspection within a subnet would require a separate design.
- **Different subnets.** The source host sends the frame to its firewall gateway MAC. The ingress leaf encapsulates it in VNI 10110 toward the service leaf. The service leaf decapsulates it and hands it to the firewall on VLAN 110. The firewall checks policy and routes the packet onto VLAN 120. The service leaf bridges the new frame into VNI 10120 toward the destination leaf.

### Does this design need a Layer 3 VNI?

The described path uses two Layer 2 VNIs. The subnet-to-subnet routing happens on the firewall, and the fabric carries Ethernet frames on each side of that routing decision. A Layer 3 VNI would enter the design if a separate requirement called for routed tenant traffic over VXLAN between VTEPs. The service leaf does not need a VBDIF acting as a server gateway for either bridge domain.

## Configuration walkthrough

The following steps describe the lab configuration intent. Device models, VRP versions, firewall platform, and exact CLI still need verification.

1. **Spines and underlay.** Build IP reachability between VTEP loopbacks. Verify the underlay paths and confirm the end-to-end MTU accommodates VXLAN encapsulation. Configure EVPN route reflection if the spines are assigned that role.
2. **Access leaves.** Map the local server attachments to their bridge domains and Layer 2 VNIs. Configure the NVE source and EVPN settings for each locally required VNI.
3. **Service leaf.** Instantiate both Layer 2 VNIs and map them to their firewall-facing tagged VLANs. Verify the corresponding bridge domains learn firewall MAC addresses on the local handoff.
4. **Firewall.** Terminate both VLANs with the gateway addresses in the table. Apply explicit inter-subnet policies with logging. Keep the server gateway addresses on the firewall so the test exercises the intended policy path.

## Verify the forwarding path

1. Test same-subnet connectivity between hosts on different leaves. This checks the Layer 2 overlay.
2. From each subnet, verify that hosts resolve the gateway MAC via ARP and can reach the gateway as permitted by firewall policy.
3. Test an allowed flow between subnets. Correlate it with the firewall session or policy log and confirm that return traffic uses the firewall.
4. Test a deliberately denied flow between subnets. Confirm the firewall records the deny and the destination receives no traffic.

## Troubleshoot by symptom

| Symptom | Where to start |
| --- | --- |
| Same-subnet connectivity fails between leaves | Check VLAN-to-BD mapping, underlay loopback reachability and MTU, EVPN adjacency, Type 3 advertisements and remote MAC learning. |
| Same-subnet connectivity works but the gateway MAC is unresolved | Trace ARP from the access leaf to the service leaf. Check VNI membership, VLAN tags on the firewall handoff and firewall interface state. |
| Both gateways resolve but an allowed inter-subnet flow fails | Check firewall policy logs, routing, next-hop ARP and the return path. Verify that the service leaf learns the relevant local and remote MAC addresses. |
| A denied inter-subnet flow still succeeds | Verify the source host's actual default gateway, check for another Layer 3 interface or route between segments, and correlate the test with firewall logs. |

[Huawei VXLAN overview](https://info.support.huawei.com/info-finder/encyclopedia/en/VXLAN.html)
