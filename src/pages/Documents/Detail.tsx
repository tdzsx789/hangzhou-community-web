import { history, useParams } from '@umijs/max';
import React, { useEffect } from 'react';
import { data } from './data';
import { data2 } from './data2';
import { data3 } from './data3';
import styles from './index.module.less';

const allData = [...data, ...data2, ...data3];

const DocumentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const currentIndex = parseInt(id || '0', 10);

  const item = allData[currentIndex];

  // Scroll to top when item changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentIndex]);

  const handleBack = () => {
    history.push('/leadership/documents');
  };

  const renderWorkContent = () => {
    if (!item?.work) {
      console.warn('Document content is missing for item:', item);
      return null;
    }
    return <div dangerouslySetInnerHTML={{ __html: item.work }} />;
  };

  if (!item) {
    return <div>Document not found</div>;
  }

  return (
    <div className={styles.detailPage}>
      <div className={styles.backBtn} onClick={handleBack}>
        返回
      </div>

      <div className={styles.contentContainer}>{renderWorkContent()}</div>
    </div>
  );
};

export default DocumentDetail;
