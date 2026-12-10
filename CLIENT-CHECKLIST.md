# Client checklist: things to confirm with Arkitek JAS

Tick each box when the client has confirmed it, and write the answer next to it.
Until an item is confirmed, the new site shows the wording in **"Site shows now"**.

## Firm facts and numbers

- [ ] **Built projects count.** Old home page said "38 built projects". Real number? (or drop it)
      Site shows now: "38" with a "to confirm" note in the code.
- [ ] **Awards.** Old home page said "9 awards". How many, and which ones? (names + year help credibility)
      Site shows now: "9".
- [ ] **Countries.** Old home page said "14 countries", but the firm's story says Malaysia and Brunei only.
      Site shows now: "2 countries: Malaysia & Brunei".
- [ ] **Years.** Established November 1991, so 35 years in 2026. OK?
- [ ] **Phone number** for the office (tap-to-call on phones). None anywhere yet.
- [ ] **Office hours** (e.g. Mon–Fri 8:30–5:30)?
- [ ] **Instagram / LinkedIn / Facebook links**, or remove them? (old links pointed nowhere)
- [ ] **Which email is main?** arkitekjas5796@gmail.com (main) and arkitekjas2@gmail.com (second). Enquiry form sends to the main one.
- [ ] **Full address wording:** "Lot 30E, 2nd & 3rd Floor, Damai Plaza 3, Jalan Damai Luyang, 88300 Kota Kinabalu, Sabah". Correct?
- [ ] **Chinese name** 司永安建筑师会所 (from her mockup). Correct characters, and OK to show in the header?
- [ ] **Free Web3Forms key** for the enquiry form: owner signs up at web3forms.com with the office email and sends the access key. (Free: 250 messages a month.)

## Projects

For **each** project, please confirm or supply:

| | Layang Layang, Mount Kinabalu | Matunggong Shoplots | Dewan SK Rancha-Rancha | Makmal Veterinar Kinarut |
|---|---|---|---|---|
| Real photo (landscape, at least 1600 px wide) | missing | missing | missing | missing |
| Location wording | Mount Kinabalu, Ranau | Matunggong, Kudat | **Rancha-Rancha, Labuan?** (old page said only "Rancha Rancha"; photo name says Labuan) | Kinarut, Papar |
| Year completed | ? | ? | ? | ? |
| Client (e.g. JKR, Sabah Parks, private) and OK to name them? | ? | ? | ? | ? |
| Status "Completed" | ? | ? | ? | ? |
| Description accurate? (written from the photo, not by the firm) | ? | ? | ? | ? |

- [ ] **Layang Layang**: the description says "two-storey, elevated steel frame, climber rest facility". Correct? Is it the Layang Layang staff quarters/hostel or the rest shelter?
- [ ] **Dewan SK Rancha-Rancha**: the old text says both "steel truss roof" and "reinforced concrete columns" and "timber-toned louvres". Which is right?
- [ ] **Makmal Veterinar Kinarut**: department name for the client (Jabatan Perkhidmatan Veterinar Sabah?).
- [ ] **More projects?** The principal's history mentions Universiti Brunei Darussalam, mosques, hospitals, resorts, shopping complexes, offices, schools, housing, banks. Any of these the firm can show (with photos and permission)? 6–9 projects fill the grid better than 4.
- [ ] **Project categories** to filter by, if more projects come: Institutional / Commercial / Residential / Public?

## Services

Proposed new wording (padded items removed: 3D BIM, acoustic engineering, FF&E, furniture prototyping, FAR strategy, traffic studies). Confirm each line:

**01 Architectural Design**
- [ ] Site study and design brief
- [ ] Concept design with 3D views
- [ ] Building plan submission to the local authority (DBKK and district councils)
- [ ] Detailed drawings and tender documents

**02 Planning**
- [ ] Feasibility studies for land and development
- [ ] Layout and master planning
- [ ] Planning permission submissions
- [ ] Subdivision and township layouts

**03 Project Management**
- [ ] Tender and contractor appointment
- [ ] Site meetings and inspections
- [ ] Cost and programme monitoring with the consultants
- [ ] Handover and Certificate of Fitness for Occupation (CF). **Is "CF" the right term in Sabah**, or does the firm use another certificate name?

**04 Interior Design**
- [ ] Space planning and layouts
- [ ] Materials, finishes and lighting
- [ ] Joinery and built-in furniture drawings
- [ ] 3D interior views

- [ ] Any service missing? (e.g. Design & Build, renovation, authority submissions only, Green Building/GBI)
- [ ] Does the firm actually do **heritage / adaptive reuse** or **environmental consulting**? The old home page listed them; the services page and her mockup do not. Site shows now: left out.

## Team

- [ ] **Headshot photos** for all 5 (same background, shoulders up). Placeholders with initials until then.
- [ ] Spelling of names: "Louisa - Amanda Soo Li Mei", "Cindy Bill M.Junius", "Muhammad Abdussalam Bin Khalib".
- [ ] Reporting lines for the org chart: Principal → Associate → Assistant Architect + Draughting Technician; Administration reports to the Principal. Correct?
- [ ] Principal's letters "B.A. (Arch) Hons, B.Arch. Hons (Liverpool), APAM, RIBA, MIID". Assumed correct.
- [ ] Firm memberships PAM, LAM, MGBC, IPDM. Assumed correct.

## Stand-in photos (remove before launch)

- [ ] Replace the 4 Wikimedia stand-in photos in `public/images/stand-in/` with the firm's own project photos, then set `usesStandInPhotos = false` in `src/data/site.ts` and delete that folder. They are not Arkitek JAS buildings (credits in `CREDITS.txt`).

## New pages (About, Services, Projects, Contact)

- [ ] Services page: confirm the 6 project stages under "How a project runs" (Brief and site visit, Concept design, Approvals, Tender, Construction, Handover) match how the firm works.
- [ ] About page: confirm the history dates (UBD campus 1986–1990, founded 1991, MOF registration 1992).
- [ ] Contact page: check the map pin lands on the right building at Damai Plaza 3.
