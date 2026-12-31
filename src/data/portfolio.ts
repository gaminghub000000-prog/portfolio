export type Clip = {
  id: string;
  title: string;
  meta: string;
  file?: string;
  embed?: string;
  url?: string;
  thumb?: string;
  tall?: boolean;
};

export const site = {
  brand: "AYU",
  brandSuffix: "EDITS",
  title: "Ayu — Gaming Video Editor",
  description:
    "I’m Ayu, a gaming video editor working in Adobe Premiere Pro. Send a raw VOD or gameplay clip and I’ll cut a fast-paced vertical edit ready for Shorts or Reels.",
  email: "ayushsangwan04@gmail.com",
  discord: "chulbulaayu1",
  instagram: "https://instagram.com/chulbulaayu",
};

export const clips: Clip[] = [
  {
    id: "showreel",
    title: "Showreel",
    meta: "Intro · 1080p60",
    file: "https://cdn.jsdelivr.net/gh/gaminghub000000-prog/portfolio@main/public/showreel.mp4",
    thumb:
      "https://cdn.jsdelivr.net/gh/gaminghub000000-prog/portfolio@main/public/showreel-thumb.jpg",
    url: "https://drive.google.com/file/d/1zi44RahS04BuaTRS24LfST3VgORkgoxl/view?usp=drivesdk",
  },
  {
    id: "long-form",
    title: "Long-Form Edit",
    meta: "YouTube · 16:9",
    embed: "https://www.youtube.com/embed/27GfpekkamE?autoplay=1&rel=0",
    url: "https://youtu.be/27GfpekkamE",
    thumb: "https://i.ytimg.com/vi/27GfpekkamE/hqdefault.jpg",
  },
  {
    id: "short-1",
    title: "Gaming Short #1",
    meta: "YouTube Short · 9:16",
    tall: true,
    embed: "https://www.youtube.com/embed/WtMv8wWEdsg?autoplay=1&rel=0",
    url: "https://youtube.com/shorts/WtMv8wWEdsg",
    thumb: "https://i.ytimg.com/vi/WtMv8wWEdsg/hqdefault.jpg",
  },
  {
    id: "short-2",
    title: "Gaming Short #2",
    meta: "Instagram Reel · 9:16",
    tall: true,
    embed: "https://www.instagram.com/p/DXdyNN9jEp0/embed",
    url: "https://www.instagram.com/p/DXdyNN9jEp0/",
    thumb: "/reel-thumb.jpg",
  },
];
