// RSVP replies open WhatsApp with this number (country code + number, no "+" or spaces).
// Host number from the printed card (Sanjay Bhandari). It is not shown on the card.
export const RSVP_WHATSAPP = '919179913535'

export const COUPLE = { bride: 'Priyal', groom: 'Shubham' }

export const VENUE = {
  name: 'JMD रिसॉर्ट',
  place: 'माण्डव (धार) म.प्र.',
  map: 'https://www.google.com/maps/search/?api=1&query=JMD+Resort+Mandav+Dhar+Madhya+Pradesh',
}

// Functions, one page per day. To add 28 December, put a new entry first:
// { id: 'day-28', weekday: 'सोमवार', date: '28 दिसम्बर 2026', items: [['कार्यक्रम का नाम', 'समय']] },
export const EVENTS = [
  {
    id: 'day-29',
    weekday: 'मंगलवार',
    date: '29 दिसम्बर 2026',
    items: [
      ['श्री गणेश पूजन व चाक', 'प्रातः 10 बजे'],
      ['हल्दी', 'दोपहर 1 बजे'],
      ['रिंग सेरेमनी व डी.जे. नाईट', 'सायं 7 बजे'],
    ],
  },
  {
    id: 'day-30',
    weekday: 'बुधवार',
    date: '30 दिसम्बर 2026',
    items: [
      ['तिलक व पल्ला', 'प्रातः 10 बजे'],
      ['मुण्डन', 'प्रातः 11 बजे', 'mundan'],
      ['मामेरा', 'दोपहर 1 बजे'],
      ['शुभलग्न', 'गोधूलि बेला'],
      ['आशीर्वाद समारोह एवं स्वरुचि भोज', 'सायं 5 बजे से'],
    ],
  },
]
