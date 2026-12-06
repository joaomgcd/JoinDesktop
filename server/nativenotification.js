import { Notification } from 'electron';

// Results reported to the callback. They are the values node-notifier used to report,
// which the callers in servernotification.js already understand.
export const NATIVE_RESULT_ACTIVATE = "activate";
export const NATIVE_RESULT_TIMEOUT = "timeout";
export const NATIVE_RESULT_DISMISSED = "dismissed";

const NATIVE_ACTION_TYPE_BUTTON = "button";

// Electron only keeps a notification alive (and its events firing) while it is referenced.
const activeNotifications = new Set();

/**
 * Shows a notification through the OS, using Electron's own Notification.
 * @param {{title:String,body:String,icon:String,actions:String[],timeoutMs:Number}} options
 * @param {(error:Error,result:String,metadata:{activationValueIndex:Number})=>void} callback called once
 */
export const showNativeNotification = ({title,body,icon,actions,timeoutMs},callback) => {
    if(!Notification.isSupported()){
        callback(new Error("Native notifications are not supported on this system"));
        return;
    }
    const args = {title,body};
    if(icon){
        args.icon = icon;
    }
    if(actions && actions.length > 0){
        args.actions = actions.map(text=>({type:NATIVE_ACTION_TYPE_BUTTON,text}));
    }
    const notification = new Notification(args);
    let timeoutHandle = null;
    let finished = false;
    const finish = (error,result,metadata = {}) => {
        if(finished) return;

        finished = true;
        clearTimeout(timeoutHandle);
        activeNotifications.delete(notification);
        callback(error,result,metadata);
    }
    notification.on("click",()=>finish(null,NATIVE_RESULT_ACTIVATE));
    notification.on("action",(event,index)=>finish(null,NATIVE_RESULT_ACTIVATE,{activationValueIndex:index}));
    notification.on("close",()=>finish(null,NATIVE_RESULT_DISMISSED));
    notification.on("failed",(event,error)=>finish(new Error(error)));
    activeNotifications.add(notification);
    notification.show();
    if(timeoutMs){
        timeoutHandle = setTimeout(()=>{
            finish(null,NATIVE_RESULT_TIMEOUT);
            notification.close();
        },timeoutMs);
    }
}
