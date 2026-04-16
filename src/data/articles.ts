export interface Article {
  id: number;
  title: string;
  date: string;
  author: string;
  summary?: string;
  contentSections: { title: string; text: string; code?: string }[];
  tags: string[];
}

const articlesData: Article[] = [
  {
    id: 1,
    title: "岛屿建设 · JavaScript 闭包小课堂",
    date: "2030-08-10",
    author: "岛主小润",
    summary: "用动森花园比喻闭包，轻松理解前端核心概念",
    contentSections: [
      { 
        title: "🌿 什么是闭包？", 
        text: "闭包就像动森里的私人花园，只有自己能访问里面的物品，外部无法随意进入～" 
      },
      { 
        title: "⛺ 实际应用场景", 
        text: "闭包常用于小岛工具、数据私有化、模块化开发，让代码更整洁安全～", 
        code: `function createCounter() {...}` 
      }
    ],
    tags: ["JavaScript", "前端技术", "岛屿工具"]
  },
  {
    id: 2,
    title: "岛屿布局 · CSS Grid 美化指南",
    date: "2030-08-15",
    author: "岛主小润",
    summary: "像摆放动森家具一样，用Grid布局打造整齐美观的页面",
    contentSections: [
      { 
        title: "🌳 什么是 Grid 布局？", 
        text: "Grid 是二维布局系统，就像动森里摆放家具、规划岛屿，能同时控制行和列，让布局超整齐～" 
      }
    ],
    tags: ["CSS", "布局", "岛屿设计"]
  },
  {
    id: 3,
    title: "✨ 小润的文艺风小岛设计分享",
    date: "2030-08-15",
    author: "小润",
    summary: "超治愈的动森岛屿搭配思路，松弛感拉满",
    contentSections: [
      { 
        title: "🌸 岛屿风格搭配", 
        text: "想要一座和我气质匹配的文艺小岛？从家具布局到植物搭配，分享我私藏的设计思路，让动森家园充满艺术感与松弛感，住起来超舒服！" 
      }
    ],
    tags: ["动森", "小岛装修", "小润"]
  }
];

export function getArticles(): Article[] {
  return articlesData;
}

export function getArticleById(id: number): Article | undefined {
  return articlesData.find(article => article.id === id);
}