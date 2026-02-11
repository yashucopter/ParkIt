import { useState, useRef } from "react";

export default function useNotification(){
    const [notification, setNotification] = useState({
	visible: false,
	message: "",
	style: 0,
    })

    const timeoutRef = useRef(null);

    const notify = (message, style = 0, delay = 2000) => {
	if(timeoutRef.current) clearTimeout(timeoutRef.current);

	setNotification({
	    visible: true,
	    message: message,
	    style: style
	})

	timeoutRef.current = setTimeout(() => {
	    setNotification((prev) => ({
		...prev,
		visible: false
	    }));
	}, delay)
    }

    return { notification, notify }
}

