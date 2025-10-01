import cx from 'classnames';
import { useEffect, useState } from 'react';
import s from './Header.module.scss';

const Header = ({ children }) => {
  const [headerHighlight, setHeaderHighlight] = useState(false);

  useEffect(() => {
    const scrollHandler = () => {
      setHeaderHighlight(window.scrollY >= 20);
    };

    window.addEventListener('scroll', scrollHandler);
    return () => window.removeEventListener('scroll', scrollHandler);
  }, []);

  return (
    <div
      className={cx(s.header, {
        [s.highlighted]: headerHighlight,
      })}
    >
      <div className={s.container}>{children}</div>
    </div>
  );
};

export default Header;
