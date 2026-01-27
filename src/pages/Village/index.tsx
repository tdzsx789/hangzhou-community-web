import React from 'react';
import styles from './index.module.less';
import villageVideo from './village.mp4';

const Village: React.FC = () => {
  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <div className={styles.subTitle}>村社同行</div>
        <div
          className={styles.contentWrapper}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <video controls style={{ maxWidth: '100%', maxHeight: '800px' }}>
            <source src={villageVideo} type="video/mp4" />
            您的浏览器不支持 video 标签。
          </video>
        </div>
      </div>
    </div>
  );
};

export default Village;
