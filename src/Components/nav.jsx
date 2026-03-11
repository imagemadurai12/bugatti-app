// import './css/Style.css';
import Bugatti from '../images/bugatti.jpg';

function nav(){  
    return(
        <div>
            <nav>
                <h1>LOGO</h1>
                <ul>
                    <li>
                        <a href="#">LINK</a>
                    </li>
                    <li>
                        <a href="#">LINK</a>
                    </li>    
                    <li>
                        <a href="#">LINK</a>
                    </li>
                    <li>
                        <a href="#">LINK</a>
                    </li>
                </ul>
            </nav>
            <img src={Bugatti} alt="Bugatti banner" />
        
        </div>
    )
}

export default nav;