---
title: Building home panel
description: "Bookmarks bar begone!"
pubDate: 2026-12-13
---

Have you ever used an app, and thought "man I wish I could just do this", but you can't, so you have to find some weird, obscure loophole? I definitely have! Screen real estate is limited on laptops, and one of my pet-peeves was how the bookmarks bar was always taking up space.

Naturally, I decided to remove it, but then I'd be looking for it 30 minutes later. Surely I could save screen space, *and* have a home for my important links. I know I could just use the keyboard shortcuts to show/hide the bookmarks bar, but then I'd have to remember keyboard shortcuts, and I'm lazy. I wanted a better, seamless option. Something that just, worked.

## The solution
I spent some time thinking about the problem, and realised that I only reach for the bookmarks bar under specific circumstances.

1. Tools I use often (specific Google Sheets like my financial planner, where going through the UI is slower than clicking a pre-defined link)
2. Short-lived tasks I need to complete quickly.
3. Quick access to apps I build.

When I saw my use-cases, it became clear that I didn't need a permanent bar, but rather an accessible launcher of sorts.

## The initial draft

All I needed was a page to hold the tools, apps, and links I wanted to access! I knew I could build that much, so I got started. I had just seen YouTube's new homepage, so I copied their UI since thumbnails and titles lined up semantically with what I wanted. But after using it for a week, I realised it was too cluttered and the UX was weird.

![A YouTube-style homepage, where every link has a large thumbnail](../../assets/blog/2026-12-13-youtube-homepage.png)
_The YouTube-style layout, with large thumbnails for every link_


## Attempt 2

Since everything was on one page, and the thumbnails were all large, it was hard to tell what each link was for. I wanted to fix the information overload, so I considered building separate pages. One for my apps, one for my links, and one for my dev tools. This separation of ideas was brilliant, thus came the bottom navigation bar inspired by many of the mobile apps I use.

![The rebuilt app with a bottom nav bar on mobile](../../assets/blog/2026-12-13-bottom-nav-mobile.png)
_The bottom navigation bar layout, which the current mobile app still uses_

## Version 3

I used this for a bit, but felt it was a bit gimmicky and didn't solve one of the issues: visibility. I had to click around to find hidden links. Folders was one thing I hated about bookmarks, because it obscures the "bookmarks" and you forget they're there. While trying to build my solution, ironically I had just rebuilt the thing I was trying to avoid.

Instead, I added a sidebar for my traditional bookmarks (think spreadsheets, calendar, and other "link" like items). Then, I used my thumbnail idea to represent "apps" like Groundwork (a strength and conditioning platform I'm building), or Immich, and other self-hosted applications which feel more like apps rather than websites I'm trying to visit.

![The new home panel with3 sidebar and thumbnails](../../assets/blog/2026-12-13-home-panel-sidebar.png)
_A sidebar for link-style bookmarks, alongside thumbnails for apps_

This combination has sat really well with my workflow, and I'm always able to visit my home panel by using built-in Firefox keyboard shortcuts to navigate to specific tabs (in this case `Alt + 1`). In addition, I installed Zen Browser, and the Glance feature has really elevated this solution and lets me open temporary instances in the same tab, so I'm truly able to use home panel as a launch pad to complete work.

## Final thoughts

As a software engineer, my first thought when I encounter issues is to try to solve them by building "my solution". With AI, and the various tools that exist nowadays, there is more freedom than ever to solve the problems you face every day.

A minor inconvenience like screen space has led me down a rabbit hole of building a custom web launcher. Along the way I've also learnt a bit about design semantics, what feels good to use, and how I like to interact with the internet.

So I encourage anyone reading this, try building something! You'll learn lots by making mistakes, realising your idea sucks, and then iterating over it again! It might just turn out good, and even if it still sucks, you're learning each step of the way.

Have a good day! - Joon.
