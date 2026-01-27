import * as mammoth from 'mammoth';
import React, { useEffect, useState } from 'react';
import styles from './index.module.less';
import result1Docx from './result1.docx';
import result2Docx from './result2.docx';
import result3Docx from './result3.docx';

const News: React.FC = () => {
  const [content1, setContent1] = useState<string>('');
  const [content2, setContent2] = useState<string>('');
  const [content3, setContent3] = useState<string>('');

  const processHtml = (html: string) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const body = doc.body;
    const resultContainer = document.createElement('div');

    const children = Array.from(body.childNodes);
    let currentGrid: HTMLDivElement | null = null;

    for (let i = 0; i < children.length; i++) {
      const node = children[i];
      let img: HTMLImageElement | null = null;

      // Check if node is an image or contains an image
      if (node.nodeName === 'IMG') {
        img = node as HTMLImageElement;
      } else if (
        node.nodeType === Node.ELEMENT_NODE &&
        (node.nodeName === 'P' || node.nodeName === 'DIV')
      ) {
        img = (node as Element).querySelector('img');
      }

      if (img) {
        if (!currentGrid) {
          currentGrid = document.createElement('div');
          currentGrid.className = 'result3-grid';
          resultContainer.appendChild(currentGrid);
        }

        const wrapper = document.createElement('div');
        wrapper.className = 'result3-item';

        // Create background image div instead of img tag
        const imgDiv = document.createElement('div');
        imgDiv.className = 'result3-img-div';
        imgDiv.style.backgroundImage = `url('${img.src}')`;
        wrapper.appendChild(imgDiv);

        // Check for caption
        let captionText = '';

        // 1. Check for inline text (in the same node as the image)
        if (node.nodeType === Node.ELEMENT_NODE && node !== img) {
          const clone = node.cloneNode(true) as Element;
          Array.from(clone.querySelectorAll('img')).forEach((image) =>
            image.remove(),
          );
          if (clone.textContent && clone.textContent.trim()) {
            captionText = clone.textContent.trim();
          }
        }

        // 2. If no inline text, look ahead for next node
        if (!captionText) {
          let tempIndex = i + 1;
          while (tempIndex < children.length) {
            const nextNode = children[tempIndex];
            // Ensure next node is not an image
            let nextHasImg = false;
            if (nextNode.nodeName === 'IMG') nextHasImg = true;
            else if (nextNode.nodeType === Node.ELEMENT_NODE)
              nextHasImg = !!(nextNode as Element).querySelector('img');

            if (nextHasImg) {
              break;
            }

            if (nextNode.textContent && nextNode.textContent.trim()) {
              captionText = nextNode.textContent.trim();
              i = tempIndex; // Consume up to this node
              break;
            }

            tempIndex++;
          }
        }

        if (captionText) {
          const captionDiv = document.createElement('div');
          captionDiv.className = 'result3-caption';
          captionDiv.textContent = captionText;

          if (captionText.length > 36) {
            captionDiv.classList.add('multi-line');
          } else {
            captionDiv.classList.add('single-line');
          }

          wrapper.appendChild(captionDiv);
        }

        currentGrid.appendChild(wrapper);
      } else {
        // Not an image, append as is
        resultContainer.appendChild(node.cloneNode(true));
        currentGrid = null; // Break grid
      }
    }

    return resultContainer.innerHTML;
  };

  useEffect(() => {
    const loadDocx = async () => {
      try {
        const [response1, response2, response3] = await Promise.all([
          fetch(result1Docx),
          fetch(result2Docx),
          fetch(result3Docx),
        ]);

        const [arrayBuffer1, arrayBuffer2, arrayBuffer3] = await Promise.all([
          response1.arrayBuffer(),
          response2.arrayBuffer(),
          response3.arrayBuffer(),
        ]);

        const [result1, result2, result3] = await Promise.all([
          mammoth.convertToHtml({ arrayBuffer: arrayBuffer1 }),
          mammoth.convertToHtml({ arrayBuffer: arrayBuffer2 }),
          mammoth.convertToHtml({ arrayBuffer: arrayBuffer3 }),
        ]);

        setContent1(processHtml(result1.value));
        setContent2(processHtml(result2.value));
        setContent3(processHtml(result3.value));
      } catch (error) {
        console.error('Error loading docx:', error);
      }
    };
    loadDocx();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <div className={styles.subTitle}>党建引领 - 治理风采</div>
        <div className={styles.contentWrapper}>
          <div className={styles.dateTitle}>2012年11月到2017年9月</div>
          <div
            className={styles.docx1}
            dangerouslySetInnerHTML={{ __html: content1 }}
          />

          <div className={styles.dateTitle} style={{ marginTop: '40px' }}>
            2017年10月到2022年9月
          </div>
          <div
            className={styles.docx1}
            dangerouslySetInnerHTML={{ __html: content2 }}
          />

          <div className={styles.dateTitle} style={{ marginTop: '40px' }}>
            2022年10月至今
          </div>
          <div
            className={styles.docx1}
            dangerouslySetInnerHTML={{ __html: content3 }}
          />
        </div>
      </div>
    </div>
  );
};

export default News;
