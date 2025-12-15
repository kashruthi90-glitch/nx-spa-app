// Uncomment this line to use CSS modules
import styles from './app.module.scss';
import products from './productMockData';
import ProductFilters from './Components/ProductFilters';
import Product from './Components/Product';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faThLarge, faList } from '@fortawesome/free-solid-svg-icons';

export function App() {
  return (
    <div className={styles["product-container"]}>
      <div className={styles["product-filters"]}>
        <ProductFilters />
      </div>
      <div className={styles["product-main"]}>
        <div className={styles["product-main-list"]}>
          <div>
            <button> 
              <FontAwesomeIcon
                icon={faThLarge}
              />
            </button>
            <button> 
              <FontAwesomeIcon
                icon={faList}
              />
            </button>
            <span> total product count </span>
          </div>
          <div>
            <label> Sort By </label>
            <select> 
              <option> Price (Lowest) </option>
              <option> Price (Highest) </option>
            </select>
          </div>
        </div>
        <div className={styles["product-item"]}>
        {products.map((p) => <Product data={p} /> )}
        </div>
      </div>
    </div>
  );
}

export default App;


