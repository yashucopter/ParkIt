import useNotificationContext from "../hooks/useNotificationContext";

function Notification(){
    const successStyle = "#30894f";
    const dangerStyle = "#963637";

    const { notification } = useNotificationContext();

    return(
	<div className={`fixed bottom-5 right-3 w-70 rounded-xl
			flex items-center hover:opacity-60 cursor-pointer
			transition-opacity duration-300
			${notification.visible ? "opacity-100" : "opacity-0 pointer-events-none"}
			`} style={{backgroundColor: notification.style === 0 ? successStyle : dangerStyle }}>

	    <span className="ml-[10px] my-[7px] text-base">{notification.message}</span>
	</div>
    )
}

export default Notification;
