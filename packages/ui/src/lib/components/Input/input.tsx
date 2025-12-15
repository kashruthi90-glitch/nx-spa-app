import styles from './input.module.scss';

type Props = {
    details?: any,
    errors?: any,
    id: string,
    label: string
};

export function Input({
    details,
    errors,
    id,
    label
}: Props) {
    return (
        <div className={styles["input-container"]}>
            <label htmlFor={id}> { label } </label>
            <input 
                id={id}
                {...details}
                className={styles["input-box"]}
            />
            {errors && errors[id] && <div> {errors[id]["message"]} </div>}
        </div>
    );
}