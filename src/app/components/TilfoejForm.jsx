import styles from '../admin/admin.module.css';

export default function TilfoejForm() {
    return (
        <form className={styles.form}>
            <label htmlFor="name">Navn:</label>
            <input type="text" name="name"></input>
            <label htmlFor="beskrivelse">Beskrivelse:</label>
            <textarea name="beskrivelse"></textarea>
            <label htmlFor="antal_dage">Antal Dage:</label>
            <input type="text" name="antal_dage"></input>
            <label htmlFor="id_dyr">ID på billedet af dyret:</label>
            <input type="text" name="id_dyr"></input>
            <input type="file"></input>
        </form>
    )
}