---
title: Specialist II Android Developer at SQDM
excerpt: Built an Android point-of-sale application for lottery and gaming sales, running on dedicated Android POS terminals. Handled ticket printing, offline-first sales with Realm, secure sync with central services, and a Kotlin codebase built on MVVM and Clean Architecture.
publishDate: 'Nov 2018 - Apr 2019 (6 mos)'
tags:
  - Kotlin
  - Android POS
  - Thermal Printing
  - MVVM
  - Clean Architecture
  - Dagger 2
  - RxAndroid
  - Realm DB
  - Retrofit
  - Offline-First
  - Repository Pattern
seo:
  title: Specialist II Android Developer - SQDM | Deymer Villa
  description: How Deymer Villa built an Android POS app for lottery, raffle and betting sales at SQDM, with ticket printing, offline sales and Realm.
  image:
    src: '../../assets/images/covers/experience-8.png'
    alt: Android POS terminal printing a lottery ticket
cover:
  src: '../../assets/images/covers/experience-8.png'
  alt: Android POS terminal printing a lottery ticket next to lottery balls
---

## About SQDM

**SQDM** is an IT consulting and software development company based in Bogotá, Colombia. It builds custom digital products, integrates systems and provides specialized technical talent for corporate clients across Latin America.

---

## The Product: Lottery & Gaming Sales on Android POS Terminals

At SQDM I worked on a **point-of-sale application for the gaming and lottery sector**. It ran on dedicated **Android POS terminals**: handheld devices with a built-in thermal printer and a physical keypad, used by sellers at street points and retail outlets.

From a single device, sellers could sell and print tickets for:

- **Chance**, Colombia's daily-number game tied to official lottery draws.
- **Lotteries**, with full tickets and fractions.
- **Raffles**, with numbered tickets and fixed draw dates.
- **Other bets and games** offered by the operator.

Every sale had to be fast, printed reliably and recorded exactly once, even when the terminal lost connectivity.

---

## Technical Scope & Contributions

* **Android POS Hardware Integration:** Integrated the terminal manufacturer's SDK to drive the **built-in thermal printer**, formatting tickets with game details, selected numbers, amounts, a unique serial and a **barcode / QR code** for later validation. Handled printer states such as out of paper, overheating and low battery so a sale was never confirmed without a printed ticket.
* **Sales Flows Designed for the Device:** Built game-specific sales screens for small POS displays and physical keypads, with fast number entry, bet validation (allowed digits, amounts and limits per game) and clear confirmation steps that kept sellers moving in high-traffic moments.
* **Offline-First Sales with Realm:** Used **Realm** as the local source of truth for sales, draws and catalog data, so the terminal kept selling during connectivity drops. Pending transactions were queued and synced in order once the network came back, avoiding duplicates and lost sales.
* **Draw Schedules & Sales Cut-offs:** Synced draw calendars and closing times from the backend and enforced them on the device, blocking sales for a draw once its cut-off time had passed.
* **Secure Sync with Central Services:** Connected the app to the operator's services with **Retrofit** to authorize sales, download configuration and upload transactions. **RxAndroid** handled background sync, retries and event streams without blocking the UI.
* **Seller Reports & Daily Closing:** Implemented sales summaries and end-of-day closing reports that sellers could review and print from the terminal for cash reconciliation.
* **Architecture & Kotlin Adoption:** Wrote new modules in **Kotlin** using **MVVM**, **Clean Architecture** and the **Repository Pattern**, keeping hardware-specific code (printer and device services) behind interfaces so business rules stayed testable and independent of the terminal model. **Dagger 2** managed dependency injection.
* **Custom UI Components:** Created reusable custom views and visual components that simplified complex interactions on compact screens.
