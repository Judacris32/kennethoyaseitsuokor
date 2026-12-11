import { site } from "@/content/site";

// Pre-filled booking email, so people only fill in the blanks.
const bookingSubject = "Booking enquiry: Ojujucalaba";
const bookingBody = `Hi Ojujucalaba team,

I'd like to book Ojujucalaba.

Event name:
Date:
City & venue:
Type (live show / feature / private event / other):
Set length:
Budget:

My name:
Phone / WhatsApp:

Thanks!`;

const pressSubject = "Press enquiry: Ojujucalaba";

const enc = encodeURIComponent;

export const bookingMailto = `mailto:${site.email}?subject=${enc(bookingSubject)}&body=${enc(bookingBody)}`;
export const pressMailto = `mailto:${site.email}?subject=${enc(pressSubject)}`;

/** Opens Gmail in the browser with the same pre-filled email (for people with no mail app set up). */
export const bookingGmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(site.email)}&su=${enc(bookingSubject)}&body=${enc(bookingBody)}`;
