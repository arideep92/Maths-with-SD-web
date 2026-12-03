export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  relativeTime: string;
  profileUrl: string;
  text: string;
}

export const googleBusinessSummary = {
  profileName: "Soumen Sir's Math Coaching Center",
  rating: 5.0,
  reviewCount: 126,
  mapsUrl: "https://maps.app.goo.gl/NDDujnMbtyKHC6A48",
  reviewsUrl:
    "https://search.google.com/local/reviews?placeid=ChIJJSF3Dcx1AjoR6ZVLHhECU5s&q=Soumen+Sir's+Math+Coaching+Center",
} as const;

export const googleReviews: GoogleReview[] = [
  {
    id: "rev-shampa-das-dey",
    author: "Shampa Das Dey",
    rating: 5,
    relativeTime: "4 months ago",
    profileUrl:
      "https://www.google.com/maps/contrib/115619241204747646497?hl=en-GB",
    text: "As parents, we are truly grateful to have found a teacher like Soumen Sir. He has been much more than a Mathematics teacher—he has been a mentor, guide, and a constant source of inspiration for our son throughout Classes 9 to 12. His positive approach to teaching and life, along with his belief that \"Trying is the most important thing\" and \"Late is always better than never,\" has left a lasting impact on our child's confidence and character. Thank you, Sir, for your dedication, patience, and for helping shape not just a good student, but a better human being. We are forever grateful.",
  },
  {
    id: "rev-shruti-das",
    author: "Shruti Das",
    rating: 5,
    relativeTime: "4 months ago",
    profileUrl:
      "https://www.google.com/maps/contrib/116172455342129458037?hl=en-GB",
    text: "Sir is truly one of the best maths teachers anyone could ask for. His way of teaching makes even the most difficult concepts easy to understand and helps students develop a genuine love for maths. He is much more than a teacher...he is a mentor, a guide, and someone who genuinely cares about every student. No matter what the problem is, he is always there to help with patience and kindness. His friendly nature and the positive classroom atmosphere made every class enjoyable and memorable.",
  },
  {
    id: "rev-sayan-das",
    author: "SAYAN DAS",
    rating: 5,
    relativeTime: "4 months ago",
    profileUrl:
      "https://www.google.com/maps/contrib/100069711416654823367?hl=en-GB",
    text: "I had the privilege of studying Mathematics under Soumen Sir from Class 9 to Class 12, and I can confidently say that he has been much more than just a teacher. He has been a true mentor, friend, philosopher, and guide. What makes Sir truly exceptional is that he doesn't just teach mathematics—he teaches the right way to approach life. He always encouraged us to face every challenge with a positive mindset and reminded us that trying is the most important step toward success. His classes were filled with patience, encouragement, and genuine care for every student.",
  },
  {
    id: "rev-sayan-bhandari",
    author: "Sayan Bhandari",
    rating: 5,
    relativeTime: "4 months ago",
    profileUrl:
      "https://www.google.com/maps/contrib/104566691222478514325?hl=en-GB",
    text: "Best... Best... Best... Teacher Ever in My Life — Soumen Sir. To me, he has always been more like an elder brother than just a teacher. Without a doubt, he is the finest mathematics teachers for WBBSE, CBSE, ICSE, and ISC students in the Salt Lake–New Town area. He didn't just teach mathematics—he made us love it. His passion, patience, and simple way of explaining concepts made even the toughest problems easy to understand. More importantly, he was always there as a mentor, guide, and friend.",
  },
  {
    id: "rev-soumalya",
    author: "Soumalya",
    rating: 5,
    relativeTime: "8 months ago",
    profileUrl:
      "https://www.google.com/maps/contrib/103053409687718885532?hl=en-GB",
    text: "He is not just a professional teacher rather a mentor and one of the best maths teacher who can make a student fall in love with maths . With him complex problems seems simple. He is the one who focuses on knowledge and education rather than mugging up only syllabus and curriculum. Here the old teacher student bond is still now present. He is not a person who seeks education as business, he doesn't even have a signboard or advertisements here.",
  },
];
