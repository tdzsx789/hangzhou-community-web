import { history } from '@umijs/max';
import React from 'react';
import homeTitle from '@/assets/homeTitle.png';
import styles from './index.module.less';

const Homepage: React.FC = () => {
  const routes = [
    { name: '首页', path: '/homepage', isHome: true },
    { name: '展厅漫游', path: '/halltour' },
    { name: '党建引领', path: '/leadership' },
    { name: '基层传音', path: '/grassroots' },
    { name: '史料索引', path: '/historyindex' },
    { name: '村社同行', path: '/village' },
  ];

  const handleNavigate = (path: string) => {
    history.push(path);
  };

  return (
    <div className={styles.container}>
      {/* Main Content Area */}
      <div className={styles.mainContent}>
        <div className={styles.titleSection}>
          <img src={homeTitle} alt="数字云展厅" className={styles.titleImage} />
        </div>

        {/* 5 Buttons Area */}
        <div className={styles.buttonGrid}>
          {routes
            .filter((r) => !r.isHome)
            .map((route) => (
              <div
                key={route.path}
                className={styles.actionButton}
                onClick={() => handleNavigate(route.path)}
              >
                {route.name}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Homepage;
