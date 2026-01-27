import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { Button, Carousel } from 'antd';
import React, { useRef } from 'react';
// Import photos
import photo1 from '@/assets/photos/1.jpg';
import photo2 from '@/assets/photos/2.jpg';
import photo3 from '@/assets/photos/3.jpg';
import photo4 from '@/assets/photos/4.jpg';
import photo5 from '@/assets/photos/5.jpg';
import photo6 from '@/assets/photos/6.jpg';
import photo7 from '@/assets/photos/7.jpg';
import photo8 from '@/assets/photos/8.jpg';
import photo9 from '@/assets/photos/9.jpg';
import photo10 from '@/assets/photos/10.jpg';
import photo11 from '@/assets/photos/11.jpg';
import styles from './index.module.less';

const photos = [
  photo1,
  photo2,
  photo3,
  photo4,
  photo5,
  photo6,
  photo7,
  photo8,
  photo9,
  photo10,
  photo11,
];

const Online: React.FC = () => {
  const carouselRef = useRef<any>(null);

  const handlePrev = () => {
    carouselRef.current?.prev();
  };

  const handleNext = () => {
    carouselRef.current?.next();
  };

  return (
    <div className={styles.container}>
      <div className={styles.mainContent}>
        <div className={styles.subTitle}>展厅漫游 - 网上展厅</div>
        <div className={styles.contentWrapper}>
          <div className={styles.carouselContainer}>
            {/* <Button
              className={styles.prevBtn}
              shape="circle"
              icon={<LeftOutlined />}
              onClick={handlePrev}
            />
            <Carousel ref={carouselRef} autoplay effect="fade">
              {photos.map((photo, index) => (
                <div key={index} className={styles.slide}>
                  <img src={photo} alt={`Online Tour ${index + 1}`} />
                </div>
              ))}
            </Carousel>
            <Button
              className={styles.nextBtn}
              shape="circle"
              icon={<RightOutlined />}
              onClick={handleNext}
            /> */}
            <iframe
              src="https://www.720yun.com/vr/ec6jtOkfOy2"
              title="Online Tour"
              className={styles.iframeContainer}
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Online;
