import {gameOfThrones1} from "../data/game_of_thrones_1";
import {useEffect, useState} from "react";

export const Book = () => {
    const [bookMark, setBookMark] = useState(null);

    const book = gameOfThrones1;
    const localStorageIndex = localStorage.getItem("got1BookMarkIndex");

    useEffect(() => {
        if (localStorageIndex) {
            setBookMark(localStorageIndex);
        }
    }, [localStorageIndex, bookMark]);

    return (
        <div className="p-8">{book.map((elem, index) => {
            const Component = elem.type;
            return <Component
                key={index}
                content={elem.content}
                index={index}
                bookMark={bookMark}
                setBookMark={setBookMark}
            />;
        })}</div>
    );
};
