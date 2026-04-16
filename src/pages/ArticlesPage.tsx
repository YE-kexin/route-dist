import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styles from './Pages.module.css';
import { getArticles } from '../data/articles';

const ArticlesPage: React.FC = () => {
  const articles = getArticles();

  return (
    <>
      <Helmet>
        <title>所有文章 | 小润的代码小岛</title>
        <meta name="description" content="小润的代码小岛，全部文章列表，记录前端与治愈日常。" />
      </Helmet>
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>小岛文章列表</h1>
        {articles.map(article => (
          <article key={article.id} className={styles.articleCard}>
            <h2><Link to={`/articles/${article.id}`}>{article.title}</Link></h2>
            <div className={styles.meta}>{article.date} · {article.author}</div>
            <p>{article.summary || article.contentSections[0]?.text.substring(0, 120)}</p>
            <Link to={`/articles/${article.id}`} className={styles.readMore}>阅读全文</Link>
          </article>
        ))}
      </div>
    </>
  );
};

export default ArticlesPage;