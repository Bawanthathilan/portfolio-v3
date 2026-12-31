# Agent brief: Bawantha Thilan

> Last updated: December 4, 2026

## What this site is

A one-page portfolio for Bawantha Thilan, with a guestbook. This file is a map of the site written for AI agents. [/llms.txt](https://bawanthathilan.vercel.app/llms.txt) is the short version. Some sections (open source PRs, writing, Spotify, PlayStation) load live in the browser, so they won't appear in the page's server HTML; the facts they summarise are below.

## Identity

- Name: Bawantha Thilan (GitHub: Bawanthathilan)
- Title: Senior Software Engineer at OREL IT; /dev/3 (Skilled) developer at OpenMRS
- In one line: builds full-stack systems and developer tools with React, Next.js and TypeScript, and contributes to open source healthcare software.
- Location: Belihuloya, Sri Lanka (Asia/Colombo, UTC+5:30). Usually replies between 9:00 and 23:00 local time.
- Email: bawantharathnayaka@gmail.com
- Site: https://bawanthathilan.vercel.app
- GitHub: https://github.com/Bawanthathilan
- LinkedIn: https://www.linkedin.com/in/bawanthathilan/
- X: https://twitter.com/ThilanBawantha
- Medium: https://medium.com/@bawantharathnayaka

## Summary

Bawantha is a Senior Software Engineer at OREL IT in Colombo, where he has worked since 2022 on e-commerce platforms serving 1,000+ active users and on planogram software used by 50,000+ people at supermarket chains worldwide. He works across the stack, mostly in React, Next.js and TypeScript.

He is also a long-time OpenMRS contributor at developer stage /dev/3 (Skilled), trusted with code review, CI, leading sprints and pushing to modules. As a 2026 OpenMRS fellow he built the Metadata Export module and its O3 admin UI, which shipped in OpenMRS 3.8.0. He mentored for Google Summer of Code 2025, and his university research project Lumoz won a best paper award at ICAC 2021 and an NBQSA 2021 merit award.

## Reading order

1. This file.
2. [/llms.txt](https://bawanthathilan.vercel.app/llms.txt): the short version.
3. [Home](https://bawanthathilan.vercel.app): the full portfolio.
4. [Résumé](https://drive.google.com/drive/folders/191j6y4c-BGXbQJD_Lp5nZW7JnGIe2NDS?usp=sharing): the latest CV, on Google Drive.
5. [GitHub](https://github.com/Bawanthathilan) and [merged OpenMRS PRs](https://github.com/pulls?q=is%3Apr+author%3ABawanthathilan+org%3Aopenmrs+is%3Amerged).

## Keys, for people reading the site

- `/`: opens the command dock, which jumps to any section.
- The theme toggle in the navbar switches light and dark.

## Site map

- `/`: home. Sections, in order: work, projects, highlights, certifications, open source, community, talks and podcasts, writing, off the clock, kind words, guestbook. Each has an anchor, for example `/#projects`.
- `/guestbook`: sign in with GitHub to leave a note; only the name is shown.
- `/llms.txt`: the short version, for a language model.
- `/agent.md`: this file.
- `/api/github/prs`: JSON of recent merged pull requests with line counts.

## Results

- 50,000+ active users on the planogram software he contributed to at OREL IT.
- 1,000+ active users on the e-commerce platform he built at OREL IT.
- Credited as both contributor and PR reviewer in the OpenMRS 3.8.0 release notes (October 2026).
- Best Paper, HCI and Information Systems track, ICAC 2021; NBQSA 2021 Merit Award (business category).

## Career (oldest to newest)

- Apr 2021 – Oct 2021 | Apium Innovations | Trainee Software Engineer | Sri Lanka
- Apr 2022 – Jul 2023 | OREL IT | Associate Software Engineer | Colombo
- Jul 2023 – Feb 2026 | OREL IT | Software Engineer | Colombo
- Feb 2026 – present | OREL IT | Senior Software Engineer | Colombo
- Jun 2026 – Aug 2026 | OpenMRS | Backend Engineering Fellow (part time) | Remote

## The work (newest first)

### Recloom

- Page: https://www.recloom.online/
- What it is: his own native macOS screen recorder (Apple silicon, macOS 15+). Records screen, camera and mic, then an editor adds cursor-following zooms, wallpapers, captions, titles and trims.
- How it's built: Swift, SwiftUI, ScreenCaptureKit, AVFoundation, Core Image, and Apple's Speech and Vision for on-device captions and blurring sensitive data. No account, nothing uploaded.
- Model: free with 1080p export; a one-time Pro upgrade adds 4K, the glass lens zoom, burned-in captions, a teleprompter and automatic layouts.

### OpenMRS Metadata Export

- Code: https://github.com/openmrs/openmrs-module-metadataexport
- What it was: a module that captures metadata from a running OpenMRS server as an Initializer package, so it can be replayed on another server.
- His part: built the Java backend and the O3 admin UI (React, TypeScript, Carbon) as an OpenMRS fellow.
- What changed: shipped as the metadata export admin tool in OpenMRS 3.8.0.

### OpenMRS 3.x

- Code: https://github.com/openmrs/openmrs-esm-core
- Docs: https://o3-docs.openmrs.org
- What it is: OpenMRS 3's React micro-frontends, built on IBM's Carbon Design System.
- His part: ongoing contributions and code review across the frontend modules.

### OREL IT e-commerce and planogram

- What it was: a complete e-commerce platform with secure checkout, and planogram software for supermarket chains.
- Proof: 1,000+ active users on the store; 50,000+ users of the planogram software.

### Lumoz Studio

- Page: http://lumoz-v2.web.app/
- What it was: a realtime AR tool for digital media creators (React, Node.js, Three.js), built as university research.
- Proof: [IEEE paper](https://ieeexplore.ieee.org/document/9671102), best paper at ICAC 2021, NBQSA 2021 merit award.

### Open source packages

- [Anything Magnifier](https://www.npmjs.com/package/magnify-anything): a React magnifying-glass component.
- [fetching-hashnode-posts](https://www.npmjs.com/package/fetching-hashnode-posts): a Node.js library for fetching Hashnode articles.

## Community

- OpenMRS: squad lead for [calendar enhancement](https://openmrs.atlassian.net/jira/polaris/projects/OMRS/ideas/view/87e4773e-f5d7-4bae-8cf8-777194dd1b09?selectedIssue=OMRS-378).
- OpenMRS: squad lead for the [metadata export tool](https://openmrs.atlassian.net/jira/polaris/projects/OMRS/ideas/view/87e4773e-f5d7-4bae-8cf8-777194dd1b09?selectedIssue=OMRS-382).
- Organiser: KCD Sri Lanka ([2022](https://community2.cncf.io/events/details/cncf-kcd-sri-lanka-presents-kcd-sri-lanka-2022/), [2023](https://community2.cncf.io/events/details/cncf-kcd-sri-lanka-presents-kcd-sri-lanka-2023/)).
- Vice president (2020): [SLIIT FOSS Community](https://www.sliitfoss.org/), organised many of its events at university.
- Organiser and designer: [GitHub Field Day](https://x.com/GHFieldDaySL) Sri Lanka; did all the event design, including the social media posts.
- Volunteer: Google DevFest.

## Talks and podcasts

- Lightning talk, GSoC Mentor Summit 2025 (Germany): [Performance Testing Enhancement Project](https://docs.google.com/presentation/d/1YlmlE5DQKObDSL2sn1ludKKraUYFnZxVMCnpOeOiqSQ/edit?usp=sharing) (slides).
- [GSoC 2026: Appointments Calendar Project](https://www.youtube.com/watch?v=5s6nDwmcST0) (video podcast), OpenMRS.
- [From First Contribution to GSoC Mentor](https://www.youtube.com/watch?v=glIBz9cI6gI), video podcast on Manpreet Talks.
- [From GSoC Student to Mentor: Ganesh's OpenMRS Journey](https://www.youtube.com/watch?v=1XpIWM_O1lM) (video podcast), OpenMRS.

## Where to start, by what a role needs

- Product or indie building, or Apple platforms: Recloom.
- Frontend or React: OpenMRS 3.x and the Metadata Export admin UI.
- Full-stack or backend: OpenMRS Metadata Export (Java module plus UI).
- Product engineering at scale: the OREL IT e-commerce and planogram work.
- Open source and community: OpenMRS 3.8.0 credits, /dev/3 stage, GSoC 2025 mentoring.

## Skills

- Languages and frameworks: TypeScript, JavaScript, React, Next.js, Node.js, Java, Swift, SwiftUI, Angular, Laravel, Three.js.
- Tools and platforms: Carbon Design System, micro-frontends, Supabase, Tailwind CSS, Azure (AZ-900), Kubernetes community (CNCF KCD program committee, 2022).
- Spoken: English and Sinhala.

## Contact

- [Email](mailto:bawantharathnayaka@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/bawanthathilan/)
- [X](https://twitter.com/ThilanBawantha)
