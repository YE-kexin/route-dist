import React, { useEffect, useState } from 'react';
import styles from './Sidebar.module.css';
import reactSvg from '../assets/xiaorun.png';
import pzPng from '../assets/peizheng.png';
import baiduPng  from '../assets/baidu.png';

// 定义 Props 类型，包含一个可选的函数
interface SidebarProps {
  onSubscribe?: (email: string) => void; // 接收一个函数，参数为邮箱，无返回值
}



const Sidebar: React.FC<SidebarProps> = ({onSubscribe}) => {
  // 2. 定义一个状态来存储当前时间
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // 3. 组件挂载后，启动一个定时器，每秒更新时间
    console.log("侧边栏组件已挂载，启动计时器...");
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // 4. 组件卸载前，必须清除定时器！这是非常关键的“清理”操作
    return () => {
      console.log("侧边栏组件即将卸载，清除计时器...");
      clearInterval(timerId);
    };
  }, []); // 空依赖数组，仅在挂载和卸载时执行


// 处理表单提交
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // 阻止表单的默认提交行为，防止页面刷新
    // 使用 FormData 或者通过 ref 获取输入框的值
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;

    if (email && onSubscribe) {
      onSubscribe(email); // 调用父组件传下来的函数，将数据传出去
      event.currentTarget.reset(); // 清空表单
    } else if (!email) {
      alert('请输入邮箱地址');
    }
  };

  return (
    <aside className={styles.sidebar}>
      {/* 作者简介（社交证明） */}
      <section className={styles.widget}>
        <h3>关于作者</h3>
        <div className={styles.authorInfo}>
          <img
            src={reactSvg}
            alt="小润"
            className={styles.avatar}
          />
          <p>大家好，我是小润，一只优雅又帅气的白色松鼠。</p>
        </div>
      </section>

{/* 在某个位置显示当前时间，作为演示 */}
      <section className={styles.widget}>
        <h3>岛屿时间</h3>
        <p>{currentTime.toLocaleTimeString()}</p>
      </section>

      {/* 社交链接（信任元素） */}
      <section className={styles.widget}>
        <h3>联系岛主</h3>
        <ul className={styles.socialLinks}>
          <li><a href="#" aria-label="GitHub">GitHub</a></li>
          <li><a href="#" aria-label="Twitter">Twitter</a></li>
          <li><a href="#" aria-label="LinkedIn">LinkedIn</a></li>
        </ul>
      </section>

      {/* 订阅 CTA - 修改表单，添加 onSubmit 事件 */}
      <section className={`${styles.widget} ${styles.ctaWidget}`}>
        <h3>岛屿周报</h3>
        <p>订阅我的小岛，每周收到前端干货🌿</p>
        <form className={styles.subscribeForm} onSubmit={handleSubmit}>
          <input type="email" name="email" placeholder="你的邮箱" required />
          <button type="submit">订阅</button>
        </form>
      </section>

      {/* 合作伙伴 logo（社交证明） */}
      <section className={styles.widget}>
        <h3>小岛邻居</h3>
        <div className={styles.partners}>
          <img src={pzPng} alt="Partner 1" />
          <img src={baiduPng} alt="Partner 2" />
        </div>
      </section>
    </aside>
  );
};

export default Sidebar;