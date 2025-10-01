import { BsTerminalFill } from '@react-icons/all-files/bs/BsTerminalFill';
import { DiGit } from '@react-icons/all-files/di/DiGit';
import { DiJavascript1 } from '@react-icons/all-files/di/DiJavascript1';
import { DiReact } from '@react-icons/all-files/di/DiReact';
import { SiRedux } from '@react-icons/all-files/si/SiRedux';
import s from './TechSkills.module.scss';

const TechSkills = () => {
  return (
    <ul className={s.container}>
    
      <li className={s.techIcon}>
        <DiJavascript1 />
      </li>
     
      <li className={s.techIcon}>
        <DiReact />
      </li>
      <li className={s.techIcon}>
        <SiRedux />
      </li>
     
      
      <li className={s.techIcon}>
        <DiGit />
      </li>
      
      <li className={s.techIcon}>
        <BsTerminalFill />
      </li>
    </ul>
  );
};

export default TechSkills;
