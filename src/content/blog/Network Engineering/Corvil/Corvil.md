---
title: '"100x Better Than Wireshark"? My First Notes on Corvil'
date: 2026-12-22
description: "An interview sent me looking for a faster packet analyzer. I ended up wondering how to find an order and where a packet gets its timestamp."
category: "Network Engineering"
cover: /images/Corvil_Series.webp
tags:
  - Corvil
  - Low Latency
  - Quant Network
  - Network Monitoring
  - Packet Capture
  - Microburst
series: "Corvil"
pinned: false
draft: false
---

<div class="corvil-essay">

During an interview for a network engineering role at a quant firm, the interviewer brought up a tool I’d never used before. Corvil.

> “It's 100 times better than Wireshark. You should definitely read up on it.”

My first thought? *Cool, maybe this one won't freeze when I open a 5 GB PCAP.*

Most of my experience is in enterprise and data center networking. Give me a packet capture and I have a pretty good idea where to start. Ask me what a trading firm wants to know about an order in the first few seconds of the day, and I have a lot more questions.

So I'm starting a notebook here. This first entry is based on what I’ve read about Corvil so far. I haven’t had hands-on time with it yet.

## What would I look at first?

![An engineer looking at a quiet network graph as the market opens in New York.](./image/market-open.webp)

To give myself something concrete to think about, I made up a message that might land on my screen at 9:30:02.

*“Our order didn’t get filled at the open. Did you see anything unusual on the network?”*

I’d probably pull up the switch interface graphs. Let’s say utilization averaged 12% over the minute around the open, and the drop counter didn’t move.

My instinct would be to keep looking elsewhere. Then I tried putting a number on just how much time a minute covers.

**There are 200,000 slices of 300 microseconds in a minute.**

![A 12% minute average can hide a 300-microsecond burst above link capacity.](./image/microburst.svg)

*Two views of an imaginary switch port. The orange area represents data arriving faster than the port can send it.*

For just one of those slices, imagine several incoming links feeding the same outgoing port at once. Packets begin to queue. If there’s enough buffer space, every packet gets through, but some spend a little longer waiting.

That brief surge is a *microburst*. Could one have happened in my example? Sure. Did it cost anyone a trade? I have no idea. I can’t even tell from the graph whether a queue formed.

What I’d really like to do is go back and watch those few hundred microseconds.

## Couldn’t I do that with Wireshark?

This is where the interviewer’s comparison started to puzzle me. Wireshark’s [dumpcap](https://www.wireshark.org/docs/man-pages/dumpcap.html) can already keep a rolling set of capture files. With the right setup, I could have the packets waiting for me when that message came in.

So what would I search for?

I’m used to starting with an IP address, a port or a TCP conversation. The person who sent me that message might start with an **order ID**.

That’s the first thing that caught my attention in [Pico’s description of Corvil’s decoders](https://www.pico.net/products/corvil-analytics/corvil-decoders/). Corvil Analytics can continuously monitor copies of traffic and read the fields inside supported trading messages. Those fields become searchable alongside the packet data.

If the order ID is in a message Corvil captured, decoded and retained, I could start with the same identifier the trader gave me. That’s a much more interesting reason to try Corvil than my original hope of opening a big file faster.

## I drew two TAPs and forgot the clocks

Looking up an order is one thing. How would I measure the time a price update took to cross a switch on its way to the trading server? I tried drawing it.

![Two optical TAPs send copies of the same update through a packet broker to Corvil. The example timestamps differ by eight microseconds.](./image/corvil-path.svg)

*My sketch, with invented timestamps. The solid line follows the update. The dashed lines follow the copies.*

An optical TAP splits off a small fraction of the light in a fiber. With one TAP on either side of the switch, I get two copies of the same packet. A packet broker forwards both to the recorder.

The timestamps in the drawing differ by **8 microseconds**. It’s tempting to label that “switch latency.” Then there’s the small matter of those dashed lines.

Where, exactly, did each copy get its timestamp?

The passive TAPs in my sketch don’t have clocks. If the recorder timestamps both copies on arrival, the difference includes any extra time one copy spent getting to the recorder. Even the lengths of those two cables matter.

I’d love to try a small experiment. Keep the live path untouched, add a longer fiber to just one monitoring path and see whether the reported interval changes. Before I could predict the result, I’d need to know where the equipment timestamps each copy and whether it compensates for the cable delay.

That’s going on my list of things to check when I get access to a lab.

## Just Getting Started

When I first heard the name Corvil, I pictured a souped-up version of Wireshark. I was mostly curious how fast it could open that 5 GB PCAP.

What I didn't expect was how many things I would end up questioning about networking itself.

How much can I really trust an interface utilization graph? How accurate are the timestamps in a packet capture? What happens to a packet between the moment it leaves a switch and the moment it appears on my screen?

These are things I rarely had to think about in my day-to-day work.

And that's probably what makes this journey interesting.

I still don't know whether Corvil is *“100 times better than Wireshark.”* Maybe that's a question I'll come back to after I've had the chance to explore it properly.

For now, I'm starting with the basics.

**How does Corvil actually get the packets?**

---

*Reading notes · [How Wireshark handles timestamps](https://www.wireshark.org/docs/wsug_html_chunked/ChAdvTimestamps.html) · [Market data analytics](https://www.pico.net/products/corvil-analytics/market-data-analytics/)*

</div>
