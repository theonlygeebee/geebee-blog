import { Link } from "react-router-dom";

const NotFound = () => {
    return ( 
        <div className="not-found">
            <h2>hey! 👋</h2>
            <p>the page can't be found 👀</p>
            <Link to="/">Back to homepage... 🏠</Link>
        </div>
     );
}
 
export default NotFound;