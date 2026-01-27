import * as mammoth from 'mammoth';
import React, { useEffect, useState } from 'react';
import styles from './index.module.less';
// @ts-expect-error
import Modal from './Modal';
import result4Docx from './result4.docx';

const Physical: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [selectedImage, setSelectedImage] = useState<{
    url: string;
    name: string;
  } | null>(null);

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
        const response = await fetch(result4Docx);
        const arrayBuffer = await response.arrayBuffer();
        const result = await mammoth.convertToHtml({ arrayBuffer });
        setContent(processHtml(result.value));
      } catch (error) {
        console.error('Error loading docx:', error);
      }
    };
    loadDocx();
  }, []);

  const handleContentClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.classList.contains('result3-img-div')) {
      const bgImage = target.style.backgroundImage;
      if (bgImage) {
        const match = bgImage.match(/url\(["']?(.*?)["']?\)/);
        if (match && match[1]) {
          const url = match[1];
          const wrapper = target.closest('.result3-item');
          const captionDiv = wrapper?.querySelector('.result3-caption');
          const name = captionDiv?.textContent || '';
          setSelectedImage({ url, name });
        }
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <div className={styles.subTitle}>展厅漫游 - 实物展陈</div>
        <div className={styles.contentWrapper}>
          <div
            dangerouslySetInnerHTML={{ __html: content }}
            onClick={handleContentClick}
          />
        </div>
      </div>
      {selectedImage && (
        <Modal image={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </div>
  );
};

export default Physical;
