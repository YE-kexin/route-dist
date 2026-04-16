import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styles from './Pages.module.css';
import { getArticles } from '../data/articles';

const HomePage: React.FC = () => {
  const articles = getArticles().slice(0, 2);

  return (
    <>
      <Helmet>
        <title>首页 | 小润的代码小岛</title>
        <meta name="description" content="这里是小润的代码小岛，分享前端知识与治愈日常～" />
      </Helmet>

      <div className={styles.page}>
        <h1 className={styles.pageTitle}>🌱 小岛最新日志</h1>

        {articles.map(article => (
          <article key={article.id} className={styles.articleCard}>
            <h2><Link to={`/articles/${article.id}`}>{article.title}</Link></h2>
            <div className={styles.meta}>{article.date} · {article.author}</div>
            <p>{article.summary || article.contentSections[0]?.text.substring(0, 100)}...</p>
            <Link to={`/articles/${article.id}`} className={styles.readMore}>阅读全文 →</Link>
          </article>
        ))}

        <div className={styles.highlightCta}>
          <p><mark className={styles.mark}>🌴 小岛干货</mark> 想要获取更多前端技巧？<a href="#">订阅岛屿周报</a>，每周推送治愈干货！</p>
        </div>
      </div>
    </>
  );
};

export default HomePage;