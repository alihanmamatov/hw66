import './header.scss';
import { Link } from 'react-router-dom';
import { cartStore, categoryStore } from '../../store/store';

const Header = () => {
    const categories = categoryStore(s => s.category);
    const carts = cartStore(s => s.cartList);

    const totalSum = () => {
        return carts.reduce((acc, total) => {
            return acc + total.count;
        }, 0);
    };

    const total = totalSum() >= 9 ? "9+" : totalSum() < 1 ? null : totalSum();

    return (
        <header className='header'>
            <div className="container header-container">
                <h1 className="header-logo"><Link to={'/'}>SHOP</Link></h1>
                <nav className="header-nav">
                    <Link className="header-nav-link" to={'/'}>home</Link>
                        {
                            categories.map(item =>{
                                return <Link 
                                className="header-nav-link"
                                to={`category/${item}`}
                                key={item}
                                >{item}</Link>
                            })
                        }
                    <Link className="header-nav-link" to={'/cart'}>cart <strong>{total}</strong></Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;
