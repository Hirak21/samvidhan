import { User } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: User & { id: string };
  }
}

export interface ConstitutionArticle {
  id: string;
  articleNumber: string;
  part: string | null;
  title: string;
  content: string;
  explanation: string | null;
  category: string | null;
  tags: string | null;
  order: number;
  landmarkCases: LandmarkCase[];
}

export interface LandmarkCase {
  id: string;
  title: string;
  year: number | null;
  summary: string | null;
  impact: string | null;
}

export interface DiscussionWithAuthor {
  id: string;
  title: string;
  content: string;
  authorId: string;
  anonymous: boolean;
  category: string;
  upvotes: number;
  downvotes: number;
  pinned: boolean;
  createdAt: Date;
  author: { name: string | null; image: string | null };
  _count: { comments: number };
}

export interface ViolationReportWithUser {
  id: string;
  description: string;
  articleRefs: string | null;
  status: string;
  createdAt: Date;
  user: { name: string | null; email: string | null };
}
