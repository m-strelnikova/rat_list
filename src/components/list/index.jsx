import { useState } from 'react';
import style from './List.module.css';

function List() {

    const [people, setPeople] = useState([
        { id: 1, name: 'Иван', age: 20 },
        { id: 2, name: 'Мария', age: 22 },
        { id: 3, name: 'Алексей', age: 21 },
        { id: 4, name: 'Марина', age: 19 },
        { id: 5, name: 'Даша', age: 23 },
        { id: 6, name: 'Глеб', age: 24 },
        { id: 7, name: 'Дима', age: 18 },
        { id: 8, name: 'Гриша', age: 20 },
        { id: 9, name: 'Серафим', age: 21 }
    ]);

    return (
        <div className={style.people_list}>
            {people.map(person => (
                <div key={person.id} className={style.people_list_card}>
                    <p>{person.name}, {person.age}</p>
                    <button
                        onClick={() =>
                            setPeople(people.filter(p => p.id !== person.id))
                        }
                    >&#65794;</button>
                </div>
            ))}
        </div>
    );
}
export default List;