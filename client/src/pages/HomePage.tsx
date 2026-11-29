import {useEffect, useState} from "react";

export default function HomePage(){
    const [message, setMessage] = useState('')

    useEffect(() => {
        fetch('/api/home')
            .then((res) => res.json())
            .then((data) => setMessage(data.message))
    }, [])


    return <div>
        Home page
        <p>{message}</p>
    </div>
}