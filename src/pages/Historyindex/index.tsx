import * as mammoth from 'mammoth';
import React, { useEffect, useState } from 'react';
import styles from './index.module.less';
import doc1 from './中国城市街道与居民委员会档案史料选编（第一册）.docx';
import doc7 from './中国城市街道与居民委员会档案史料选编（第七册）.docx';
import doc3 from './中国城市街道与居民委员会档案史料选编（第三册）.docx';
import doc9 from './中国城市街道与居民委员会档案史料选编（第九册）.docx';
import doc2 from './中国城市街道与居民委员会档案史料选编（第二册）.docx';
import doc5 from './中国城市街道与居民委员会档案史料选编（第五册）.docx';
import doc8 from './中国城市街道与居民委员会档案史料选编（第八册）.docx';
import doc6 from './中国城市街道与居民委员会档案史料选编（第六册）.docx';
import doc10 from './中国城市街道与居民委员会档案史料选编（第十册）.docx';
import doc4 from './中国城市街道与居民委员会档案史料选编（第四册）.docx';

const docList = [
  { name: '中国城市街道与居民委员会档案史料选编（第一册）', file: doc1 },
  { name: '中国城市街道与居民委员会档案史料选编（第二册）', file: doc2 },
  { name: '中国城市街道与居民委员会档案史料选编（第三册）', file: doc3 },
  { name: '中国城市街道与居民委员会档案史料选编（第四册）', file: doc4 },
  { name: '中国城市街道与居民委员会档案史料选编（第五册）', file: doc5 },
  { name: '中国城市街道与居民委员会档案史料选编（第六册）', file: doc6 },
  { name: '中国城市街道与居民委员会档案史料选编（第七册）', file: doc7 },
  { name: '中国城市街道与居民委员会档案史料选编（第八册）', file: doc8 },
  { name: '中国城市街道与居民委员会档案史料选编（第九册）', file: doc9 },
  { name: '中国城市街道与居民委员会档案史料选编（第十册）', file: doc10 },
];

const Historyindex: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const processHtml = (rawHtml: string) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');

    // Process TOC entries
    const ps = doc.querySelectorAll('p');
    const tocIds = new Set<string>();

    ps.forEach((p) => {
      const link = p.querySelector('a');
      const target = link || p;
      const text = target.textContent || '';

      // Match "Title ... Number" pattern
      // Captures: 1=Title, 2=Separator, 3=Number
      const regex = /^(.*?)([.\s\u3000\u00A0…]+)(\d+)$/;
      const match = text.match(regex);

      if (match) {
        const title = match[1];
        const pageNum = match[3];

        p.classList.add('toc-entry');

        const newInner = `<span class="toc-title">${title}</span><span class="toc-filler"></span><span class="toc-num">${pageNum}</span>`;

        if (link) {
          link.classList.add('toc-link');
          link.innerHTML = newInner;

          const href = link.getAttribute('href');
          if (href && href.startsWith('#')) {
            tocIds.add(href.substring(1));
          }
        } else {
          p.innerHTML = `<div class="toc-link">${newInner}</div>`;
        }
      }
    });

    // Style target elements
    tocIds.forEach((id) => {
      let target =
        doc.getElementById(id) || doc.querySelector(`[name="${id}"]`);
      if (target) {
        // If target is an inline anchor (common in generated docs), try to find the container element
        if (target.tagName === 'A' && !target.textContent?.trim()) {
          if (target.parentElement) {
            target = target.parentElement;
          }
        }
        target.classList.add('toc-target-heading');
      }
    });

    return doc.body.innerHTML;
  };

  useEffect(() => {
    const loadDocx = async () => {
      if (selectedIndex === null) {
        setContent('');
        return;
      }

      try {
        const file = docList[selectedIndex].file;
        const response = await fetch(file);
        const arrayBuffer = await response.arrayBuffer();
        const result = await mammoth.convertToHtml({ arrayBuffer });
        setContent(processHtml(result.value));
      } catch (error) {
        console.error('Error loading docx:', error);
      }
    };
    loadDocx();
  }, [selectedIndex]);

  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const link = target.closest('a');

    if (link && link.classList.contains('toc-link')) {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const id = href.substring(1);
        const element =
          document.getElementById(id) ||
          document.querySelector(`[name="${id}"]`);

        if (element) {
          const isMobile = window.innerWidth <= 768;
          const headerOffset = isMobile ? 100 : 200;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition =
            elementPosition + window.scrollY - headerOffset;

          window.scrollTo({
            behavior: 'auto',
            top: offsetPosition,
          });
        }
      }
    }
  };

  const handleItemClick = (index: number) => {
    setSelectedIndex(index);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedIndex(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <div className={styles.subTitle}>史料索引</div>
        <div className={styles.contentWrapper}>
          {selectedIndex === null ? (
            docList.map((item, index) => (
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
              <div
                className={styles.detailContentContainer}
                onClick={handleContentClick}
              >
                <div dangerouslySetInnerHTML={{ __html: content }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Historyindex;
