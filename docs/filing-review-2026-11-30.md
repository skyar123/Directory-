# Filing review, 30 Nov 2026

Skylar found listings on the "Evaluations and developmental concerns" page that did not belong there:
- harm reduction;
- El Telar;
- Dolly Parton's Imagination Library and Kaleidoscope, under "Program that monitors my child's development".

She also found two other problems. A "bilingual health and mental health providers" listing read as ConnectEd Circles, and speech and OT providers were each crammed into one listing.

## Why it happened

1. **Pages trust the SNIFF tags, and the tags were never reviewed.** Every folder and need page is built from the SNIFF questions each listing is filed under. Most of those tags came straight from the v19 workbook. Some look like they were made by matching words:
   - harm reduction mentions "HIV/HepC testing", and was filed under "comprehensive developmental assessment";
   - the county health clinic mentions "pregnancy testing", and was filed under the same question;
   - the clinic's "cardiovascular screening" also filed it under "screening for a behaviour or feelings problem".

   Earlier reviews checked phones, hours and addresses, not where a listing was filed. A single wrong tag is enough to put a listing on a page.
2. **Provider lists looked like one provider.** Some workbook rows list several providers, but the card's call button, website and email were filled from one of them. The bilingual health list showed ConnectEd Circles' website and email, so the whole card read as ConnectEd Circles. The speech and OT lists showed one therapist's phone as the main number.
3. **Word matching on names.** The development folder also pulled in any listing whose name contained words like "evaluation" or "pediatric therapy". That brought in an orthopedic clinic.
4. **No folders for speech and OT.** Both shared one combined question, "Therapy: occupational, speech, and feeding".

## What changed (`scripts/apply-filing-fix-2026-11-30.mjs`)

- **Wrong tags removed.** I reviewed every tag behind the curated pages (the need tiles and the development and autism folders) against the listing's own words, and removed 35 that had no support. Examples:
  - harm reduction and the county clinic are off developmental assessment;
  - Dolly Parton's Imagination Library, Kaleidoscope, the bilingual early childhood list and the Verner centers are off "monitors my child's development";
  - El Telar is off "free school evaluation";
  - the speech and OT lists were filed under counseling; those listings are now gone;
  - two peer hotlines are off counseling;
  - several holiday and free store listings are off utility help.
- **One listing per provider.** Speech and OT now have a listing for each provider, and a Speech therapy folder and an OT folder on Home. Membership comes from a hand-checked `svc` tag, never a word in the name. Huff Center Therapies (Mission's pediatric rehab) is added.
  - FIRSTwnc was on the old speech list, but what kind of therapy it offers is not confirmed, so it is not in the Speech folder. Its listing says so.
- **Provider lists say whose number is whose.** The bilingual health list no longer includes ConnectEd Circles, and its card has no single provider's website. Every number on the other provider lists says whose it is. A website, email or address that belonged to only one of the listed providers was dropped from the card; it is still in the write-up.
- **Duplicates merged.** Olson Huff Center and ECAC each had two listings; each now has one. Old links open the kept listing.

## Keeping it fixed

`npm run check` now fails:
- when a listing is filed under a curated page's question but nothing in its name or write-up supports it;
- when a listing named for several providers has a number that does not say whose it is;
- on an unknown service tag.

Run against the data from before this fix, it finds 28 problems, including every listing in Skylar's screenshots.

The other 700 or so listings carry tags that no page uses directly. Those are worth the same review, one section at a time.
