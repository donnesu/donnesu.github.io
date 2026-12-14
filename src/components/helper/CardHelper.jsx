import './CardHelper.css'
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

const CardHelper = ({ title, link, image }) => {
    const cardImage = <img className='card_img' src={image} alt={title} />;

    return (
        <article className={`card_article${link === '/LonghornRacing' ? ' card_article--longhorn' : ''}`}>
            {link.startsWith('http') ? (
                <a href={link} target="_blank" rel="noreferrer" aria-label={`Visit ${title} project`}>
                    {cardImage}
                </a>
            ) : (
                <Link to={link}>{cardImage}</Link>
            )}
        </article>
    )
}

export default CardHelper;

CardHelper.propTypes = {
    title: PropTypes.string.isRequired,
    link: PropTypes.string.isRequired,
    image: PropTypes.string,
};
