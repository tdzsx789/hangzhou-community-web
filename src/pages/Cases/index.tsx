import React, { useState } from 'react';
import { caseData1 } from './caseData1';
import { caseData2 } from './caseData2';
import { caseData3 } from './caseData3';
import { caseData4 } from './caseData4';
import { list } from './data';
import { list3 } from './data3';
import { list4 } from './data4';
import styles from './index.module.less';

const allList = [
  ...caseData1,
  ...caseData2,
  ...caseData3,
  ...caseData4,
  ...list,
  ...list3,
  ...list4,
];

const Cases: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleItemClick = (index: number) => {
    setSelectedIndex(index);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedIndex(null);
    window.scrollTo(0, 0);
  };

  const renderCaseContent = () => {
    if (selectedIndex === null) return null;
    const item = allList[selectedIndex];
    if (!item) return null;

    return (
      <div>
        <div className={styles.caseTitle}>{item.name}</div>
        <div className={styles.caseSummary}>
          {item.summary
            .split('\n')
            .map((line, i) => (line.trim() ? <p key={i}>{line}</p> : null))}
        </div>
        {item.images &&
          item.images.map((img, i) => (
            <div key={i} className={styles.caseImageContainer}>
              {img.url && (
                <img
                  src={img.url}
                  alt={img.name}
                  className={styles.caseImage}
                />
              )}
              {img.name && (
                <div className={styles.caseImageCaption}>{img.name}</div>
              )}
            </div>
          ))}
      </div>
    );
  };

  // Calculate offsets for list rendering
  const offset2 = caseData1.length;
  const offset3 = offset2 + caseData2.length;
  const offset4 = offset3 + caseData3.length;
  const offset5 = offset4 + caseData4.length;
  const offset6 = offset5 + list.length;
  const offset7 = offset6 + list3.length;

  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <div className={styles.subTitle}>基层传音 - 实践案例</div>
        <div className={styles.contentWrapper}>
          {selectedIndex === null ? (
            <>
              <div className={styles.introText}>
                一、基层强则国家强，基层安则天下安
              </div>
              {caseData1.map((item, index) => (
                <div
                  key={index}
                  className={styles.listItem}
                  onClick={() => handleItemClick(index)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemDetail}>「详情」</div>
                </div>
              ))}

              <div className={styles.introText} style={{ marginTop: '40px' }}>
                二、把服务群众、造福群众作为基层治理的出发点和落脚点
              </div>
              {caseData2.map((item, index) => (
                <div
                  key={index + offset2}
                  className={styles.listItem}
                  onClick={() => handleItemClick(index + offset2)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemDetail}>「详情」</div>
                </div>
              ))}

              <div className={styles.introText} style={{ marginTop: '40px' }}>
                三、巩固基层政权，完善基层民主制度
              </div>
              {caseData3.map((item, index) => (
                <div
                  key={index + offset3}
                  className={styles.listItem}
                  onClick={() => handleItemClick(index + offset3)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemDetail}>「详情」</div>
                </div>
              ))}

              <div className={styles.introText} style={{ marginTop: '40px' }}>
                四、构建党组织领导的共建共治共享的城乡基层治理格局
              </div>
              {caseData4.map((item, index) => (
                <div
                  key={index + offset4}
                  className={styles.listItem}
                  onClick={() => handleItemClick(index + offset4)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemDetail}>「详情」</div>
                </div>
              ))}

              <div className={styles.introText} style={{ marginTop: '40px' }}>
                五、提高社会化、法制化、智能化、专业化水平，构建富有活力和效率的新型基层社会治理体系
              </div>
              {list.map((item, index) => (
                <div
                  key={index + offset5}
                  className={styles.listItem}
                  onClick={() => handleItemClick(index + offset5)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemDetail}>「详情」</div>
                </div>
              ))}

              <div className={styles.introText} style={{ marginTop: '40px' }}>
                六、坚持和发展新时代“枫桥经验”
              </div>
              {list3.map((item, index) => (
                <div
                  key={index + offset6}
                  className={styles.listItem}
                  onClick={() => handleItemClick(index + offset6)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemDetail}>「详情」</div>
                </div>
              ))}

              <div className={styles.introText} style={{ marginTop: '40px' }}>
                七、坚持大抓基层的鲜明导向推进以党建引领基层治理”
              </div>
              {list4.map((item, index) => (
                <div
                  key={index + offset7}
                  className={styles.listItem}
                  onClick={() => handleItemClick(index + offset7)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemDetail}>「详情」</div>
                </div>
              ))}
            </>
          ) : (
            <div className={styles.detailView}>
              <div className={styles.backBtn} onClick={handleBack}>
                返 回
              </div>
              <div className={styles.detailContentContainer}>
                {renderCaseContent()}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cases;
