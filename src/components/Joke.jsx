import { react, useState } from 'react'
import Button from './Button';
import './Joke.css';

export default function Joke() {
    const [joke, setJoke] = useState("");

    const jokeapi = () => {
        fetch("https://sv443.net/jokeapi/v2/joke/Programming?type=single")
        .then((res) => res.json())
        .then((data) => setJoke(data.joke))
    }

    return(
        <div className='joke' >
            <Button api={jokeapi}></Button>
            {joke}
        </div>
    );
}