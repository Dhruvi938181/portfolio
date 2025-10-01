import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import projects from '../../../data/projects';
import { useModal } from '../../../hooks/modalHook';

const ModalProjectCard = () => {
  const { id } = useParams();
  const { image, title, links, technologies } = projects.find(
    (p) => id === p.id,
  );
  const { isVisible, toggleModal } = useModal();

  useEffect(() => {
    toggleModal();
  }, []);

  return (
    <div> </div>
    // <Modal show={isVisible} onClose={toggleModal}>
    //   <div className={s.cardWrapper}>
    //     <LazyLoadImage
    //       alt="project-img"
    //       src={image.src}
    //       effect="blur"
    //       width="100%"
    //       wrapperClassName={s.image}
    //       placeholderSrc={image.placeholderSrc}
    //     />

    //     <div className={s.cardBody}>
    //       <h3 className={s.title}>{title}</h3>

    //       <div className={s.technologies}>
    //         {technologies.map((tech, index) => (
    //           <span key={index}>{tech}</span>
    //         ))}
    //       </div>
    //     </div>

    //     <div className={s.cardFooter}>
    //       {!!links.site && (
    //         <Button
    //           style={{ width: '12rem' }}
    //           className="primary"
    //           href={links.site}
    //           target="_blank"
    //         >
    //           <BiLinkExternal /> &nbsp; View project
    //         </Button>
    //       )}

    //       {!!links.repo && (
    //         <Button
    //           style={{ width: '12rem' }}
    //           className="primary"
    //           href={links.repo}
    //           target="_blank"
    //         >
    //           <BiLinkExternal /> &nbsp; Know more
    //         </Button>
    //       )}
    //     </div>
    //   </div>
    // </Modal>
  );
};

export default ModalProjectCard;
