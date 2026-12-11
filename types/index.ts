export interface Instructor {
  id: number;
  name: string;
  title: string;
  profileImage: string;
  bannerImage: string;
  enrollments: number;
  followers: number;
  rating: number;
  reviewCount: number;
  skills: string[];
  categories: string[];
}

export interface Course {
  id: number;
  title: string;
  thumbnail: string;
  label: string;
  language: string;
  instructorName: string;
  instructorTitle: string;
  instructorImage: string;
  rating: number;
  reviewCount: number;
  enrollments: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  skills: string[];
  categories: string[];
  price: number;
  originalPrice: number;
}