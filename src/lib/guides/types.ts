export interface GuideSection { heading: string; body: string[]; bullets?: string[] }
export interface Guide { slug: string; title: string; excerpt: string; category: string; level: "debutant" | "intermediaire" | "avance"; minutes: number; updatedAt: string; accent: string; sections: GuideSection[] }
