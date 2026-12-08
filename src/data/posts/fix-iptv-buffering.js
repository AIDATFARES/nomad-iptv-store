import { parseArticle } from '@/lib/article';

const body = `
The stream locks up in the 88th minute, the spinner turns, and half the room blames the service. It is the most common complaint about any IPTV subscription, and in our experience the service itself is the culprit far less often than people assume. Most stalls begin somewhere between your router and your screen, and they can be tracked down by checking one link at a time.

This is the order the Nomad IPTV support team follows when a customer writes in about buffering. Some customers type the name as NomadIPTV or Nomad TV, but the checklist is the same either way. It starts with the free and quick tests, moves outwards, and tells you when to stop and hand over the numbers. You need nothing more than a phone and half an hour.

## What buffering really means

Live video travels as a steady run of small chunks. Your player holds a few seconds of them in reserve so that tiny delays on the way never reach your eyes. Buffering is that reserve running dry: chunks arrive more slowly than the player consumes them, so the picture waits.

That gives three suspects. The chunks may leave the server too slowly, they may crawl through your home network, or the device may be too tired to unpack them. Only one of the three is under your control at the start, which is why the home network comes first.

![A diagram of four places where a stream can slow down at home: provider servers, the broadband line, the router and Wi-Fi, and the device with its player](/images/blog/nm-fig-home-path.webp)

Use this map from right to left. The device and the Wi-Fi are the easiest links to test, and they cause the most trouble.

## Two quick questions first

Answer these before touching any setting, because they decide where to look.

**One channel or all of them?** If three unrelated channels stall, the problem sits on your side of the connection. If only one channel misbehaves while the rest play fine, the fault is in that single feed, and no amount of router tuning will fix it. Jump to the section on single channels near the end.

**All day or only in the evening?** Constant trouble points to a weak link such as poor Wi-Fi or an overloaded device. Trouble that shows up between roughly 7 and 11 p.m. suggests congestion, either inside your home or on the shared line of your area, because that is when everyone streams at once.

## How much speed a screen needs

Plenty of people say they have fast internet and still buffer. The speed printed on the contract is not the speed that reaches the TV. The chart gives rough planning figures per stream. They are not promises, since real needs depend on the channel, the app and the encoding.

![A bar chart of the download speed to plan for per screen: about 3 Mbps for standard definition, 5 to 8 for 720p, 10 to 15 for Full HD and 25 or more for 4K](/images/blog/nm-fig-speed-needs.webp)

Multiply by the screens that run together. A house with a 4K match in the lounge, a Full HD series upstairs and a phone in the kitchen wants something like 45 to 50 Mbps of stable speed, before anybody starts a video call. If your own total lands near that, plain capacity may be the whole story.

:::callout Run the speed test on the television or stick itself, not on a phone in another room. If the result is less than double what your streams need, expect evening stalls until something changes.

## Step 1: restart in the right order

It sounds like a joke, yet it fixes more problems than anything else, because routers and players collect small faults over weeks. Do it carefully. Close the app and switch the device off. Unplug the router for thirty seconds, plug it back in and wait until every light is steady. Only then start the device, so that it asks a freshly started router for a clean connection.

## Step 2: count the screens that are really playing

Your plan allows a fixed number of screens at once. A tablet left running in a bedroom, a phone with the app open in a pocket and a second TV that fell asleep on a channel all count. They also eat into your home bandwidth, and going over the plan limit makes the service refuse or restart a stream.

Close the player everywhere except on the device you are testing. If the picture turns smooth, you have your answer. If the household truly needs more screens, the [pricing page](/pricing/) shows how to add one.

## Step 3: swap Wi-Fi for a cable

Wi-Fi is convenient and unpredictable. Walls, a microwave, a neighbour's network on the same channel and plain distance can cut real speed to a third of the headline figure. A network cable removes the guesswork, and for a TV that never moves it is the biggest single improvement available.

If the TV is too far from the router, two middle paths work well. A mesh unit placed halfway gives a better signal than one router shouting through three walls, and power-line adapters carry the network over the electrical wiring and often beat a weak wireless link. After either change, repeat the speed test.

When Wi-Fi is the only option, put the television on the 5 GHz band. It is faster and less crowded than 2.4 GHz, though it travels a shorter distance.

## Step 4: take other traffic off the line

While you test, pause everything else: big downloads, console updates, cloud backups, video calls and other streams. They all share one connection. Many routers have a quality of service setting that can give the TV priority; if yours does, switch it on and see whether the evening stalls disappear.

Look at the quiet devices too. Cameras uploading video all day, phones syncing photos and smart speakers can take more than you would think.

## Step 5: adjust the player

The same stream can behave differently in two apps. Open the player settings and look at three things.

- **Buffer size.** Some players let you raise the reserve from a few seconds to ten or fifteen. A larger reserve absorbs short dips and costs only a slightly later start.
- **Decoder.** If the app offers hardware and software decoding, try the other one. Older devices sometimes struggle with one of them in 4K.
- **Quality.** If a Full HD or standard definition copy of the channel exists, test it. A 4K feed on a marginal line stalls where Full HD plays happily.

Clear the app cache and update the player to its newest version as well. If it still misbehaves, the [Nomad IPTV team](/contact/) can recommend another player for your device, and each [setup guide](/installation/) lists some options.

## Step 6: look after the device

Cheap sticks and old televisions run hot and fill up. A Fire TV Stick with only a few hundred megabytes of free space will stutter however good the network is. Delete apps you never open, restart it and let it cool down, and check that its system software is current, since updates often repair video playback.

If the picture breaks into blocks or flashes black, inspect the HDMI cable and port. That is a display problem, not buffering.

## Step 7: look beyond your home

When a cable, a fresh router and a single active screen still stall, run a speed test at the busiest hour and write the figure down. Compare it with what you pay for. If it falls far below at the same time every evening, congestion sits with your internet provider and a call to them is the right move. Ask whether the line shows errors and whether your plan slows down at peak times.

A VPN can change the route your traffic takes. Some make streams smoother and others add delay, so switch yours off for one test.

## When only one channel misbehaves

Open two or three other channels in the same group. If they play cleanly, the fault is limited to that channel. Live feeds come from outside sources, and now and then one drops its own signal or a rights holder alters it. Send the [support team](/support/) the exact channel name, the group it sits in and the time you noticed. A precise report is fixed much faster than "football is broken".

If a whole group fails at once, say so. It helps the team separate a single-channel fault from a wider one.

## A routine for stubborn cases

If nothing above has worked, run this once on a quiet evening and note the result of each line.

1. Restart the device and the router in order, then wait five minutes.
2. Close every other screen and pause every download.
3. Connect the TV by cable if you possibly can.
4. Run a speed test on the TV and record it.
5. Play one Full HD channel for ten minutes and note any stall.
6. Play one 4K channel for ten minutes and note any stall.
7. Repeat at about 9 p.m., when the network is busiest.

Send those numbers on WhatsApp together with your device model and player. With measurements in hand the answer is usually specific: "your Wi-Fi falls under 10 Mbps in the evening, use a cable" or "this channel has a fault on our side".

## Questions we hear often

**Is buffering the provider's fault?** Sometimes, but it is the least likely place to begin. A provider-side fault normally hits many customers at once and often a group of channels together. Most single-home stalls come from Wi-Fi, a busy network or an old device.

**Will a faster internet plan solve it?** Only if speed was the limit. If the cause is Wi-Fi quality or a crowded router, a bigger plan changes nothing. Test with a cable before paying for more speed.

**Does 4K buffer more than Full HD?** It needs about twice the speed, so on a marginal line it stalls first. Dropping to Full HD on a weak connection is a sensible fix, not a failure.

**Does the time of day matter?** Yes. Evening congestion is real, both inside the home and on shared lines in the neighbourhood.

**Should I try before I commit?** If you are still choosing, yes. A [free trial](/free-trial/) lets you test streams on your own connection at the hours you actually watch, which is the only test that counts.

## The short version

Buffering is a reserve that runs dry, and the cause is almost always in the last few metres: Wi-Fi, a crowded network, too many screens or a tired device. Restart in order, close the extra screens, use a cable, clear the line of other traffic, adjust the player and only then look outwards. Keep notes, because numbers turn a vague complaint into a quick fix.

:::cta Try Nomad IPTV on your own TV and your own connection before paying, with a real person on WhatsApp if anything stalls. | /free-trial/ | Request a free trial
`;

export default {
  slug: 'fix-iptv-buffering',
  title: 'Why IPTV Buffers and the Order in Which to Fix It',
  seoTitle: 'Nomad IPTV Buffering Fix: 7 Checks in the Right Order',
  metaDescription: 'Nomad IPTV buffering guide: why IPTV stalls, how much speed 4K really needs and seven fixes in order, from restarts and cables to player settings.',
  description:
    'IPTV freezing at the worst moment? See what buffering really is, how much speed each screen needs and seven checks to run in order, from the router to the player app.',
  category: 'Troubleshooting',
  date: '2026-12-05',
  updated: '2026-12-08',
  image: '/images/blog/nm-cover-buffering.webp',
  imageAlt: 'A television with a spinning buffering wheel and the caption: stream stalling, work through it in order',
  body: parseArticle(body),
};
