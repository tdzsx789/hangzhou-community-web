import React, { useState } from 'react';
import { data } from './data';
import { data2 } from './data2';
import { data3 } from './data3';
import styles from './index.module.less';

const allData = [...data, ...data2, ...data3];

const Documents: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleItemClick = (index: number) => {
    setSelectedIndex(index);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedIndex(null);
    window.scrollTo(0, 0);
  };

  const renderWorkContent = () => {
    if (selectedIndex === null) return null;
    const item = allData[selectedIndex];
    if (!item?.work) {
      console.warn('Document content is missing for item:', item);
      return null;
    }
    return <div dangerouslySetInnerHTML={{ __html: item.work }} />;
  };

  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <div className={styles.subTitle}>党建引领 - 重要文件</div>
        <div className={styles.contentWrapper}>
          {selectedIndex === null ? (
            allData.map((item, index) => (
              <div
                key={index}
                className={styles.listItem}
                onClick={() => handleItemClick(index)}
                style={{ cursor: 'pointer' }}
              >
                <div className={styles.itemName}>{item.name}</div>
                <div className={styles.itemDetail}>「详情」</div>
              </div>
            ))
          ) : (
            <div className={styles.detailView}>
              <div className={styles.backBtn} onClick={handleBack}>
                返 回
              </div>
              <div className={styles.detailContentContainer}>
                {renderWorkContent()}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Documents;
