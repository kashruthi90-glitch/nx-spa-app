import { 
    SUPPORTED_CATEGORIES,
    SUPPORTED_COMPANIES,
    SUPPORTED_COLORS
} from '../utils';
import styles from '../app.module.scss';

export default function ProductFilters() {
    return (
        <>
            <div>
                <input type="search" id="search" placeholder="Search" />
            </div>
            <div className={styles["product-filters-category"]}>
                <h3> Category </h3>
                {SUPPORTED_CATEGORIES.map((c) => {
                    return (<button key={c.value}> {c.label} </button>)
                })}
            </div>
            <div>
                <h3> Company </h3>
                <select>
                    {SUPPORTED_COMPANIES.map((comp) => {
                        return (
                            <option key={comp.value}> {comp.label} </option>
                        );
                    })}
                </select>
            </div>
            <div>
                <h3> Colors </h3>
                <div className={styles["product-filters-color-container"]}>
                    {SUPPORTED_COLORS.map((col) => {
                        return (
                            <div
                                key={col.value}
                                className={styles["product-filters-color"]}
                                style={{backgroundColor: col.value}}
                            > </div>
                        );
                    })}
                </div>
            </div>
            <div>
                <h3> Price </h3>
                <input id="price" type="range" min={0} max={10000} />
            </div>
            <div>
                <label htmlFor="freeShipping"> Free Shipping </label>
                <input type="checkbox" id="freeShipping" />
            </div>
        </>
    );
}