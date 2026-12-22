# Google Forms and Sheets

The website intentionally has no form submission backend. Create approved student application, enquiry, teacher-training, outsourcing and accommodation forms in Google Forms. Add responder and embed URLs only to a central configuration after publishing and testing permissions. Sheets must remain private to administrators. Do not store private URLs or submitted student records in the source repository.

The Contact page links to the approved public student application form (`https://forms.gle/k2HKFs7NyPfzPsMH8`) and general enquiry form (`https://forms.gle/cGQNZgBZCczN1v1H9`). Each form also has an optional, lazy-loaded embed using its published `viewform` URL; the visible action always opens the public short link in a new tab. Never replace these responder links with private edit or response URLs.

The Teacher Training page accepts the published responder URL through `NEXT_PUBLIC_TEACHER_TRAINING_FORM_URL` at build time. Set it to the approved `https://docs.google.com/forms/.../viewform` URL; the site validates the host and path, derives the embedded URL, and also provides a direct form link. Do not use a private edit URL. If the variable is unset, the page displays the pending-approval notice and the SHOL WhatsApp contact instead of an invented or broken form.
