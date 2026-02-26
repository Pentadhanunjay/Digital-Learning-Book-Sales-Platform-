export const catalog = {
  courses: [
    {
      id: "course-js-foundations",
      title: "JavaScript Foundations",
      category: "Programming",
      price: 1999,
      currency: "INR",
      previewLectures: ["intro", "variables"],
      drmEnabled: true
    }
  ],
  ebooks: [
    {
      id: "ebook-react-handbook",
      title: "React Handbook",
      category: "Programming",
      price: 499,
      currency: "INR",
      previewPages: [1, 2, 3, 4, 5],
      downloadable: false
    }
  ],
  books: [
    {
      id: "book-system-design",
      title: "System Design Interview Prep",
      price: 799,
      currency: "INR",
      stock: 120
    }
  ],
  liveClasses: [
    {
      id: "live-node-masterclass",
      title: "Node.js Masterclass",
      scheduledAt: "2026-03-10T14:00:00.000Z",
      price: 999,
      currency: "INR"
    }
  ]
};

export const coupons = [
  {
    code: "WELCOME10",
    type: "percentage",
    value: 10,
    usageLimit: 100,
    usedCount: 0,
    modules: ["course", "ebook", "live_class", "bookstore"],
    validFrom: "2025-01-01",
    validTo: "2027-01-01"
  },
  {
    code: "FREECOURSE",
    type: "free_access",
    value: 100,
    usageLimit: 25,
    usedCount: 0,
    modules: ["course"],
    validFrom: "2025-01-01",
    validTo: "2026-12-31"
  }
];

export const orders = [];
