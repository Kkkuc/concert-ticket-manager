import {useEffect, useState} from "react";

export default function HomePage(){
    const [message, setMessage] = useState('')
    const isLoggedIn = Boolean(localStorage.getItem("token"));

    useEffect(() => {
        fetch('/api/home')
            .then((res) => res.json())
            .then((data) => setMessage(data.message))
    }, [])


    return <div>
        {isLoggedIn && (
            <p className="font-semibold text-green-700 mb-2">
                You are logged in
            </p>
        )}
        Home page
        <p>{message}</p>
    </div>
}