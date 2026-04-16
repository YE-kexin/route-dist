import React, { useState, useEffect } from 'react';
import styles from './MainContent.module.css';

// 定义一篇文章的数据结构，就像定义一个“文章对象”的模板
// TypeScript 的特性，帮助我们规范数据格式
interface Article {
  id: number;
  title: string;
  date: string;
  author: string;
  contentSections: {
    title: string;
    text: string;
    code?: string; // 可选的代码块内容
  }[];
  tags: string[];
}



const MainContent: React.FC = () => {
  // 2. 使用 useState 定义一个状态变量 articles 和它的修改函数 setArticles
  // 初始状态是一个空数组，表示还没有文章数据
  const [articles, setArticles] = useState<Article[]>([]);
  // 为了更好的用户体验，我们可以增加一个 loading 状态
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 3. 使用 useEffect 来处理“副作用”，比如数据获取
  // 空数组 [] 作为第二个参数，意味着这个 effect 只在组件“挂载”后执行一次
  useEffect(() => {
    // 模拟一个从服务器获取数据的异步操作
    console.log("组件已挂载，开始获取文章数据...");

    // 模拟一个网络请求，2秒后返回数据
    const fetchData = async () => {
      // 这里通常是一个 fetch 或 axios 调用，我们直接用 setTimeout 模拟
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 模拟从服务器返回的数据
      const mockArticles: Article[] = [
        {
          id: 1,
          title: "岛屿建设 · JS 闭包小课堂",
          date: "2030-08-10",
          author: "岛主小润",
          contentSections: [
            { title: "🌿 什么是闭包？", text: "闭包就像动森里的私人花园，只有自己能访问里面的小物品～" },
            { title: "⛺ 实际使用场景", text: "用来做小岛工具、私有数据管理超方便！", code: `function createCounter() {...}` }
          ],
          tags: ["前端技术", "岛屿工具"]
        },
        {
          id: 2,
          title: "岛屿布局 · CSS Grid 美化指南",
          date: "2030-08-15",
          author: "岛主小润",
          contentSections: [
            { title: "🌳 什么是 Grid 布局？", text: "就像动森家具摆放，二维布局让你的小岛更整齐美观～" }
          ],
          tags: ["CSS布局", "岛屿设计"]
        },
        {
          id: 3,
          title: "✨ 小润的文艺风小岛设计分享",
          date: "2030-08-15",
          author: "小润",
          contentSections: [
            { title: "🌸 岛屿风格搭配", text: "想要一座和我气质匹配的小岛？从家具布局到植物搭配，分享我私藏的岛屿设计思路，让你的动森家园充满艺术感与松弛感，住起来超舒服！" }
          ],
          tags: ["动森", "小岛装修", "小润"]
        },
      ];

      setArticles(mockArticles); // 用获取到的数据更新状态
      setIsLoading(false);       // 数据加载完成，关闭 loading 状态
      console.log("文章数据获取完成！");
    };

    fetchData();

    // 这里可以有一个 return 函数，用于“清理”操作，比如取消请求。
    // 在这个模拟场景中，我们没有实际发请求，所以不需要清理。
    // return () => {
    //   console.log("组件即将卸载，清理操作...");
    // };
  }, []); // 空依赖数组，等同于 componentDidMount

  // 4. 根据 isLoading 状态显示不同的内容
  if (isLoading) {
    return <main className={styles.main}><p>加载文章中...</p></main>;
  }

  return (
    <main className={styles.main}>
      {/* 使用 map 函数遍历 articles 数组，为每篇文章生成一个 <article> 组件 */}
      {articles.map((article) => (
        <article key={article.id} className={styles.article}>
          <header className={styles.articleHeader}>
            {/* 通过 {} 将JavaScript变量插入到JSX中 */}
            <h2>{article.title}</h2>
            <p>发布于 <time dateTime={article.date}>{article.date}</time> by {article.author}</p>
          </header>

          {/* 同样使用 map 来遍历内容章节 */}
          {article.contentSections.map((section, index) => (
            <section key={index} className={styles.section}>
              <h3>{section.title}</h3>
              <p>{section.text}</p>
              {section.code && ( // 条件渲染：如果存在 code 属性，则显示代码块
                <pre className={styles.codeBlock}>
                  {section.code}
                </pre>
              )}
            </section>
          ))}

          <footer className={styles.articleFooter}>
            <p>
              标签:{' '}
              {article.tags.map((tag, tagIndex) => (
                // 为每个标签生成一个链接，用条件判断是否添加逗号
                <span key={tagIndex}>
                  <a href="#">{tag}</a>
                  {tagIndex < article.tags.length - 1 && ', '}
                </span>
              ))}
            </p>
          </footer>
        </article>
      ))}

      {/* 营销高亮 CTA 区域保持不变 */}
      <div className={styles.highlightCta}>
        <p><mark className={styles.mark}>🔥 热门教程：</mark> 想要掌握更多前端技巧？<a href="#">点击这里订阅我的 newsletter</a>，每周推送干货！</p>
      </div>
    </main>
  );
};

export default MainContent;