import useNotification from "../hooks/useNotification";
import { NotificationContext } from "./NotificationContext";

export const NotificationProvider = ({ children }) => {
    const notificationState = useNotification();

    return (
	<NotificationContext.Provider value={notificationState}>
	    {children}
	</NotificationContext.Provider>
    );
};

export default NotificationProvider;
