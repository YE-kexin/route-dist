import React from 'react';
import { Helmet } from 'react-helmet-async';
import styles from './Pages.module.css';

const AboutPage: React.FC = () => {
  return (
    <>
      <Helmet>
      <title>关于岛主 | 小润的代码小岛</title>
        <meta name="description" content="我是岛主小润，在无人岛写代码的前端开发者，分享前端知识与动森装修心得～" />
      </Helmet>
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>🏝️ 关于岛主</h1>
        <div className={styles.aboutContent}>
          <p>👋 你好呀！我是**岛主小润**，一只住在无人岛上的前端开发者～</p>
          <p>日常喜欢写代码、装修小岛，把技术和动森治愈感结合在一起✨</p>
          <p>这座小岛博客用来记录我的前端学习心得、实战技巧，还有超可爱的动森装修灵感！</p>
          <p>🌿 欢迎常来我的小岛做客，一起快乐写代码～</p>
        </div>
      </div>
    </>
  );
};

export default AboutPage;