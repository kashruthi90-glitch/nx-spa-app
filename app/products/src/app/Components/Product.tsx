import styles from '../app.module.scss';

type Props = {
    data: {
        imgUrl: string,
        name: string,
        cost: number
    }
}

export default function Product({data}: Props) {
    return (
        <div className={styles["product-item-container"]}>
            <div className={styles["product-item-img"]}>
                <img src={data.imgUrl} />
            </div>
            <div className={styles["product-item-details"]}>
                <span> {data.name} </span>
                <span> {`$ ${data.cost}`} </span>
            </div>
        </div>
    );
}