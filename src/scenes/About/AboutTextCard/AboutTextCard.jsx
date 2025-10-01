import s from './AboutTextCard.module.scss';

const AboutTextCard = () => {
  return (
    <div className={s.card}>
      <p style={{ textAlign: 'justify' }}>
        Hi Everyone, I am{' Dhruvi Patel '},
        <span className={s.purple}>a passionate Full Stack Developer from India.  </span>
        <br />
         I have experience in building modern and responsive web applications using React.js, Node.js, and JavaScript.  
        <br />
       Currently, I am working on developing e-commerce platforms and dynamic web solutions.  
        <br />
        <br />
        My hobbies beyond programming:
      </p>

      <ul style={{ marginLeft: 14 }}>
        <li className={s.aboutActivity}>
          - Playing Games
        </li>
        <li className={s.aboutActivity}>
          - Reading
        </li>
        <li className={s.aboutActivity}>
          - Travelling
        </li>
      </ul>
    </div>
  );
};

export default AboutTextCard;
