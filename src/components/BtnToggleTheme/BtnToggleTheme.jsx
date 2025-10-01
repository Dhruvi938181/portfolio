import { useMemo } from 'react';
import ToggleDarkIcon from '../../assets/toggle-dark.svg?react';
import ToggleLightIcon from '../../assets/toggle-light.svg?react';
import { useThemeContext } from '../../hooks/themeHook/themeHook';
import Button from '../UIElements/Button/Button';
import s from './BtnToggleTheme.module.scss';

const BtnToggleTheme = ({ className }) => {
  const { dark, toggleTheme } = useThemeContext();

  const ToggleThemeIcon = useMemo(
    () => (dark ? ToggleDarkIcon : ToggleLightIcon),
    [dark],
  );

  return (
    <Button
      addClass={className}
      onClick={toggleTheme}
      label="theme toggle"
    >
      <ToggleThemeIcon className={s.toggleTheme} />
    </Button>
  );
};

export default BtnToggleTheme;
